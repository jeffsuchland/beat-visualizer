import { useEffect } from 'react';
import { useSequencerStore } from '../stores/useSequencerStore';
import { startPlayback, stopPlayback, triggerInstrument, updateTempo } from '../audio/engine';
import * as Tone from 'tone';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      // Don't capture if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.code) {
        case 'Space': {
          e.preventDefault();
          const isPlaying = useSequencerStore.getState().isPlaying;
          if (isPlaying) {
            stopPlayback();
          } else {
            await startPlayback();
          }
          break;
        }
        // Number keys 1-8 trigger pads
        case 'Digit1':
        case 'Digit2':
        case 'Digit3':
        case 'Digit4':
        case 'Digit5':
        case 'Digit6':
        case 'Digit7':
        case 'Digit8': {
          await Tone.start();
          const padIndex = parseInt(e.code.replace('Digit', '')) - 1;
          triggerInstrument(padIndex);
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          const state = useSequencerStore.getState();
          const newTempo = Math.min(200, state.tempo + 5);
          state.setTempo(newTempo);
          updateTempo(newTempo);
          break;
        }
        case 'ArrowDown': {
          e.preventDefault();
          const state = useSequencerStore.getState();
          const newTempo = Math.max(60, state.tempo - 5);
          state.setTempo(newTempo);
          updateTempo(newTempo);
          break;
        }
        case 'KeyC': {
          if (!e.ctrlKey && !e.metaKey) {
            useSequencerStore.getState().clearPattern();
          }
          break;
        }
        case 'KeyR': {
          if (!e.ctrlKey && !e.metaKey) {
            useSequencerStore.getState().randomizePattern();
          }
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
