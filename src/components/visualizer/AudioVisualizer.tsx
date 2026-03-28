import { useRef, useEffect } from 'react';
import * as Tone from 'tone';
import { getMasterGain } from '../../audio/engine';
import { TRACK_COLORS } from '../../types';
import { useSequencerStore } from '../../stores/useSequencerStore';

export function AudioVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number>(0);
  const isPlaying = useSequencerStore((s) => s.isPlaying);

  useEffect(() => {
    if (!isPlaying) {
      // Clear canvas when stopped
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
      return;
    }

    const master = getMasterGain();
    if (!master) return;

    // Create analyser from raw context
    const rawCtx = Tone.getContext().rawContext;
    if (!rawCtx) return;

    const analyser = rawCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.8;

    // Connect via Tone's internal node
    try {
      const toneNode = master as unknown as { output: { connect: (dest: AudioNode) => void } };
      if (toneNode.output && toneNode.output.connect) {
        toneNode.output.connect(analyser);
      }
    } catch {
      // Fallback: try direct connection
      try {
        (master as unknown as AudioNode).connect(analyser);
      } catch {
        return;
      }
    }

    analyserRef.current = analyser;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animFrameRef.current = requestAnimationFrame(draw);

      const width = canvas.width;
      const height = canvas.height;

      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, width, height);

      // Draw frequency bars
      const barWidth = width / bufferLength;
      const colors = TRACK_COLORS;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * height * 0.9;
        const colorIndex = Math.floor((i / bufferLength) * colors.length);
        const color = colors[colorIndex % colors.length];

        // Bar
        ctx.fillStyle = color + '80';
        ctx.fillRect(
          i * barWidth,
          height - barHeight,
          barWidth - 1,
          barHeight
        );

        // Glow top
        const gradient = ctx.createLinearGradient(0, height - barHeight, 0, height - barHeight + 4);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(i * barWidth, height - barHeight, barWidth - 1, 4);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      try {
        const toneNode = master as unknown as { output: { disconnect: (dest: AudioNode) => void } };
        if (toneNode.output && toneNode.output.disconnect) {
          toneNode.output.disconnect(analyser);
        }
      } catch {
        // ignore disconnect errors
      }
    };
  }, [isPlaying]);

  return (
    <div className="glass-panel p-3 overflow-hidden">
      <canvas
        ref={canvasRef}
        width={600}
        height={80}
        className="w-full h-16 sm:h-20 rounded-lg"
        style={{ background: 'rgba(10, 10, 26, 0.5)' }}
      />
    </div>
  );
}
