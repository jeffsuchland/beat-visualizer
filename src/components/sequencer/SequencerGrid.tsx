import { STEPS, TRACKS } from '../../types';
import { GridCell } from './GridCell';
import { TrackLabel } from './TrackLabel';
import { PlayheadIndicator } from './PlayheadIndicator';

export function SequencerGrid() {
  return (
    <div className="glass-panel p-4 overflow-x-auto">
      <div className="flex gap-2">
        {/* Track labels column */}
        <div className="flex flex-col gap-1.5 justify-center flex-shrink-0">
          {Array.from({ length: TRACKS }, (_, track) => (
            <div key={track} className="h-[36px] flex items-center sm:h-[40px]">
              <TrackLabel track={track} />
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="flex-1 relative min-w-0">
          <PlayheadIndicator />
          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${STEPS}, minmax(24px, 1fr))`,
              gridTemplateRows: `repeat(${TRACKS}, minmax(36px, 40px))`,
            }}
          >
            {Array.from({ length: TRACKS }, (_, track) =>
              Array.from({ length: STEPS }, (_, step) => (
                <GridCell key={`${track}-${step}`} track={track} step={step} />
              ))
            )}
          </div>

          {/* Beat markers */}
          <div
            className="grid mt-1.5"
            style={{ gridTemplateColumns: `repeat(${STEPS}, minmax(24px, 1fr))` }}
          >
            {Array.from({ length: STEPS }, (_, step) => (
              <div
                key={step}
                className="text-center text-[9px]"
                style={{
                  color: step % 4 === 0 ? 'var(--text-secondary)' : 'transparent',
                }}
              >
                {step % 4 === 0 ? step / 4 + 1 : ''}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
