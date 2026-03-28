import { useSequencerStore } from '../../stores/useSequencerStore';
import { ShareButton } from '../share/ShareButton';
import { ExportButton } from '../share/ExportButton';
import { KitSelector } from '../controls/KitSelector';

export function Footer() {
  const clearPattern = useSequencerStore((s) => s.clearPattern);
  const randomizePattern = useSequencerStore((s) => s.randomizePattern);
  const mode = useSequencerStore((s) => s.mode);
  const setMode = useSequencerStore((s) => s.setMode);

  return (
    <footer className="glass-panel px-4 py-3 flex flex-wrap items-center gap-3">
      {/* Mode toggle */}
      <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
        <button
          className="px-3 py-1.5 text-xs font-medium transition-all"
          style={{
            background: mode === 'sequencer' ? 'rgba(123, 47, 247, 0.2)' : 'transparent',
            color: mode === 'sequencer' ? '#7b2ff7' : 'var(--text-secondary)',
          }}
          onClick={() => setMode('sequencer')}
        >
          Grid
        </button>
        <button
          className="px-3 py-1.5 text-xs font-medium transition-all"
          style={{
            background: mode === 'pads' ? 'rgba(123, 47, 247, 0.2)' : 'transparent',
            color: mode === 'pads' ? '#7b2ff7' : 'var(--text-secondary)',
          }}
          onClick={() => setMode('pads')}
        >
          Pads
        </button>
      </div>

      {/* Kit selector on mobile */}
      <div className="sm:hidden">
        <KitSelector />
      </div>

      {/* Pattern actions */}
      <button
        onClick={clearPattern}
        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        Clear
      </button>
      <button
        onClick={randomizePattern}
        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        Random
      </button>

      <div className="ml-auto flex items-center gap-2">
        <ShareButton />
        <ExportButton />
      </div>

      {/* Keyboard hints */}
      <div className="hidden lg:flex items-center gap-3 text-[10px] ml-4" style={{ color: 'var(--text-secondary)' }}>
        <span><kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'var(--bg-cell)' }}>Space</kbd> Play</span>
        <span><kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'var(--bg-cell)' }}>1-8</kbd> Pads</span>
        <span><kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'var(--bg-cell)' }}>R</kbd> Random</span>
        <span><kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'var(--bg-cell)' }}>C</kbd> Clear</span>
      </div>
    </footer>
  );
}
