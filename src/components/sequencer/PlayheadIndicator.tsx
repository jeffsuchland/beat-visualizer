import { useSequencerStore } from '../../stores/useSequencerStore';
import { STEPS } from '../../types';

export function PlayheadIndicator() {
  const currentStep = useSequencerStore((s) => s.currentStep);
  const isPlaying = useSequencerStore((s) => s.isPlaying);

  if (!isPlaying || currentStep < 0) return null;

  const leftPercent = (currentStep / STEPS) * 100;

  return (
    <div
      className="absolute top-0 bottom-0 pointer-events-none z-10 rounded-md"
      style={{
        left: `${leftPercent}%`,
        width: `${100 / STEPS}%`,
        background: 'rgba(255, 255, 255, 0.06)',
        borderLeft: '2px solid rgba(255, 255, 255, 0.2)',
        transition: 'left 50ms linear',
      }}
    />
  );
}
