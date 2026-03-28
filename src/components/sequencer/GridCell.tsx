import { memo } from 'react';
import { motion } from 'motion/react';
import { useSequencerStore } from '../../stores/useSequencerStore';
import { getTrackColor } from '../../utils/colors';

interface GridCellProps {
  track: number;
  step: number;
}

export const GridCell = memo(function GridCell({ track, step }: GridCellProps) {
  const isActive = useSequencerStore((s) => s.pattern[track][step]);
  const isCurrentStep = useSequencerStore((s) => s.currentStep === step);
  const toggleCell = useSequencerStore((s) => s.toggleCell);

  const color = getTrackColor(track);
  const isHit = isActive && isCurrentStep;

  return (
    <motion.button
      className="grid-cell w-full aspect-square rounded-md cursor-pointer relative overflow-hidden"
      style={{
        background: isActive ? color : isCurrentStep ? 'var(--playhead-color)' : 'var(--bg-cell)',
        opacity: isActive ? 1 : 0.7,
        border: `1px solid ${isActive ? color + '40' : 'var(--border-color)'}`,
      }}
      animate={{
        scale: isHit ? [1, 1.15, 1] : 1,
        boxShadow: isHit
          ? `0 0 12px ${color}80, 0 0 24px ${color}40`
          : isActive
            ? `0 0 6px ${color}30`
            : 'none',
      }}
      transition={{ duration: 0.12, ease: 'easeOut' }}
      whileHover={{
        background: isActive ? color : 'var(--bg-cell-hover)',
        scale: 1.05,
      }}
      whileTap={{ scale: 0.92 }}
      onClick={() => toggleCell(track, step)}
      aria-label={`Track ${track + 1}, Step ${step + 1}, ${isActive ? 'active' : 'inactive'}`}
    />
  );
});
