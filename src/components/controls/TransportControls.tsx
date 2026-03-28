import { useSequencerStore } from '../../stores/useSequencerStore';
import { startPlayback, stopPlayback, updateTempo } from '../../audio/engine';

export function TransportControls() {
  const isPlaying = useSequencerStore((s) => s.isPlaying);
  const tempo = useSequencerStore((s) => s.tempo);
  const setTempo = useSequencerStore((s) => s.setTempo);

  const handlePlayStop = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  };

  const handleTempoChange = (value: number) => {
    setTempo(value);
    updateTempo(value);
  };

  return (
    <div className="flex items-center gap-4">
      {/* Play/Stop button */}
      <button
        onClick={handlePlayStop}
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
        style={{
          background: isPlaying
            ? 'linear-gradient(135deg, #ff006e, #ff5400)'
            : 'linear-gradient(135deg, #06d6a0, #118ab2)',
          boxShadow: isPlaying
            ? '0 0 20px rgba(255, 0, 110, 0.4)'
            : '0 0 20px rgba(6, 214, 160, 0.4)',
        }}
        aria-label={isPlaying ? 'Stop' : 'Play'}
      >
        {isPlaying ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
            <rect x="3" y="2" width="4" height="14" rx="1" />
            <rect x="11" y="2" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
            <path d="M4 2l12 7-12 7V2z" />
          </svg>
        )}
      </button>

      {/* Tempo control */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
          BPM
        </span>
        <input
          type="range"
          min={60}
          max={200}
          value={tempo}
          onChange={(e) => handleTempoChange(Number(e.target.value))}
          className="w-24 sm:w-32"
        />
        <span className="text-sm font-mono font-bold w-8 text-center" style={{ color: 'var(--neon-4)' }}>
          {tempo}
        </span>
      </div>
    </div>
  );
}
