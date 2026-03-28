import { useSequencerStore } from '../../stores/useSequencerStore';
import { loadKit } from '../../audio/engine';
import { KitName } from '../../types';

const kits: { name: KitName; label: string }[] = [
  { name: 'electronic', label: 'Electronic' },
  { name: 'hiphop', label: 'Hip-Hop' },
  { name: 'lofi', label: 'Lo-Fi' },
  { name: '808', label: '808' },
];

export function KitSelector() {
  const currentKit = useSequencerStore((s) => s.currentKit);
  const setKit = useSequencerStore((s) => s.setKit);

  const handleSelect = (name: KitName) => {
    setKit(name);
    loadKit(name);
  };

  return (
    <div className="flex gap-1.5">
      {kits.map(({ name, label }) => (
        <button
          key={name}
          onClick={() => handleSelect(name)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
          style={{
            background: currentKit === name ? 'rgba(123, 47, 247, 0.25)' : 'rgba(255,255,255,0.03)',
            color: currentKit === name ? '#7b2ff7' : 'var(--text-secondary)',
            border: currentKit === name ? '1px solid rgba(123, 47, 247, 0.3)' : '1px solid transparent',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
