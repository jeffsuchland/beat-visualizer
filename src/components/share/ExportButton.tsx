import { useState } from 'react';
import * as Tone from 'tone';
import { useSequencerStore } from '../../stores/useSequencerStore';
import { startPlayback, stopPlayback } from '../../audio/engine';

export function ExportButton() {
  const [exporting, setExporting] = useState(false);
  const isPlaying = useSequencerStore((s) => s.isPlaying);
  const tempo = useSequencerStore((s) => s.tempo);

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);

    const wasPlaying = isPlaying;
    if (wasPlaying) stopPlayback();

    try {
      const recorder = new Tone.Recorder();
      Tone.getDestination().connect(recorder);

      recorder.start();
      await startPlayback();

      // Record one full loop (16 sixteenth notes)
      const loopDuration = (60 / tempo) * 4 * 1000; // 4 beats in ms
      await new Promise((resolve) => setTimeout(resolve, loopDuration + 100));

      stopPlayback();
      const blob = await recorder.stop();

      Tone.getDestination().disconnect(recorder);
      recorder.dispose();

      // Download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `beatdrop-${Date.now()}.webm`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed:', err);
    }

    if (wasPlaying) startPlayback();
    setExporting(false);
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
      style={{
        background: exporting ? 'rgba(255, 0, 110, 0.2)' : 'rgba(255,255,255,0.05)',
        color: exporting ? '#ff006e' : 'var(--text-secondary)',
        border: '1px solid rgba(255,255,255,0.08)',
        opacity: exporting ? 0.7 : 1,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      {exporting ? 'Recording...' : 'Export'}
    </button>
  );
}
