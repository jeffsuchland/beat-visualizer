import { memo } from 'react';
import { useSequencerStore } from '../../stores/useSequencerStore';
import { TRACK_NAMES } from '../../types';
import { getTrackColor } from '../../utils/colors';

interface TrackLabelProps {
  track: number;
}

export const TrackLabel = memo(function TrackLabel({ track }: TrackLabelProps) {
  const isMuted = useSequencerStore((s) => s.trackMutes[track]);
  const isSoloed = useSequencerStore((s) => s.trackSolos[track]);
  const toggleMute = useSequencerStore((s) => s.toggleMute);
  const toggleSolo = useSequencerStore((s) => s.toggleSolo);
  const color = getTrackColor(track);

  return (
    <div className="flex items-center gap-1.5 min-w-[100px] pr-2">
      <div
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 6px ${color}60` }}
      />
      <span
        className="text-xs font-medium truncate flex-1"
        style={{ color: isMuted ? 'var(--text-secondary)' : color, opacity: isMuted ? 0.4 : 1 }}
      >
        {TRACK_NAMES[track]}
      </span>
      <button
        className="text-[10px] font-bold px-1 rounded"
        style={{
          color: isMuted ? '#ff4444' : 'var(--text-secondary)',
          background: isMuted ? 'rgba(255,68,68,0.15)' : 'transparent',
        }}
        onClick={() => toggleMute(track)}
        title="Mute"
      >
        M
      </button>
      <button
        className="text-[10px] font-bold px-1 rounded"
        style={{
          color: isSoloed ? '#ffbe0b' : 'var(--text-secondary)',
          background: isSoloed ? 'rgba(255,190,11,0.15)' : 'transparent',
        }}
        onClick={() => toggleSolo(track)}
        title="Solo"
      >
        S
      </button>
    </div>
  );
});
