import { useSequencerStore } from '../../stores/useSequencerStore';
import { setMasterVolume } from '../../audio/engine';

export function VolumeControl() {
  const masterVolume = useSequencerStore((s) => s.masterVolume);
  const setVolume = useSequencerStore((s) => s.setMasterVolume);

  const handleChange = (value: number) => {
    setVolume(value);
    setMasterVolume(value);
  };

  return (
    <div className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        {masterVolume > 0.3 && <line x1="15" y1="9" x2="15" y2="15" />}
        {masterVolume > 0.6 && <line x1="18" y1="7" x2="18" y2="17" />}
      </svg>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={masterVolume}
        onChange={(e) => handleChange(Number(e.target.value))}
        className="w-20"
      />
    </div>
  );
}
