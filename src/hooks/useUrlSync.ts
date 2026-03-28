import { useEffect } from 'react';
import { useSequencerStore } from '../stores/useSequencerStore';
import { decodePattern } from '../utils/patternCodec';
import { loadKit } from '../audio/engine';

export function useUrlSync() {
  // Load pattern from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const decoded = decodePattern(hash);
    if (decoded) {
      const store = useSequencerStore.getState();
      store.setPattern(decoded.pattern);
      store.setTempo(decoded.tempo);
      store.setKit(decoded.kit);
      loadKit(decoded.kit);
    }
  }, []);
}
