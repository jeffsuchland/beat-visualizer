import { useState } from 'react';
import { useSequencerStore } from '../../stores/useSequencerStore';
import { encodePattern } from '../../utils/patternCodec';

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const pattern = useSequencerStore((s) => s.pattern);
  const tempo = useSequencerStore((s) => s.tempo);
  const kit = useSequencerStore((s) => s.currentKit);

  const handleShare = async () => {
    const hash = encodePattern(pattern, tempo, kit);
    const url = `${window.location.origin}${window.location.pathname}#${hash}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      window.location.hash = hash;
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
      style={{
        background: copied ? 'rgba(6, 214, 160, 0.2)' : 'rgba(255,255,255,0.05)',
        color: copied ? '#06d6a0' : 'var(--text-secondary)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}
