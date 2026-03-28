import { TransportControls } from '../controls/TransportControls';
import { KitSelector } from '../controls/KitSelector';
import { VolumeControl } from '../controls/VolumeControl';

export function Header() {
  return (
    <header className="glass-panel px-4 py-3 flex flex-wrap items-center gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
          style={{
            background: 'linear-gradient(135deg, #ff006e, #7b2ff7)',
            boxShadow: '0 0 15px rgba(123, 47, 247, 0.3)',
          }}
        >
          BD
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            BeatDrop
          </h1>
          <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
            Visual Beat Maker
          </p>
        </div>
      </div>

      <TransportControls />

      <div className="hidden sm:block">
        <KitSelector />
      </div>

      <div className="ml-auto">
        <VolumeControl />
      </div>
    </header>
  );
}
