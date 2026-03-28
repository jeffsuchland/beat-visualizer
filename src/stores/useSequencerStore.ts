import { create } from 'zustand';
import { KitName, STEPS, TRACKS } from '../types';

interface SequencerState {
  pattern: boolean[][];
  isPlaying: boolean;
  tempo: number;
  currentStep: number;
  currentKit: KitName;
  trackMutes: boolean[];
  trackSolos: boolean[];
  masterVolume: number;
  mode: 'sequencer' | 'pads';

  toggleCell: (track: number, step: number) => void;
  setTempo: (bpm: number) => void;
  setPlaying: (playing: boolean) => void;
  setCurrentStep: (step: number) => void;
  setKit: (kit: KitName) => void;
  setMasterVolume: (vol: number) => void;
  toggleMute: (track: number) => void;
  toggleSolo: (track: number) => void;
  clearPattern: () => void;
  randomizePattern: () => void;
  setMode: (mode: 'sequencer' | 'pads') => void;
  setPattern: (pattern: boolean[][]) => void;
}

const createEmptyPattern = (): boolean[][] =>
  Array.from({ length: TRACKS }, () => Array(STEPS).fill(false));

export const useSequencerStore = create<SequencerState>((set) => ({
  pattern: createEmptyPattern(),
  isPlaying: false,
  tempo: 120,
  currentStep: -1,
  currentKit: 'electronic',
  trackMutes: Array(TRACKS).fill(false),
  trackSolos: Array(TRACKS).fill(false),
  masterVolume: 0.8,
  mode: 'sequencer',

  toggleCell: (track, step) =>
    set((state) => {
      const newPattern = state.pattern.map((row) => [...row]);
      newPattern[track][step] = !newPattern[track][step];
      return { pattern: newPattern };
    }),

  setTempo: (bpm) => set({ tempo: Math.max(60, Math.min(200, bpm)) }),

  setPlaying: (playing) => set({ isPlaying: playing }),

  setCurrentStep: (step) => set({ currentStep: step }),

  setKit: (kit) => set({ currentKit: kit }),

  setMasterVolume: (vol) => set({ masterVolume: vol }),

  toggleMute: (track) =>
    set((state) => {
      const newMutes = [...state.trackMutes];
      newMutes[track] = !newMutes[track];
      return { trackMutes: newMutes };
    }),

  toggleSolo: (track) =>
    set((state) => {
      const newSolos = [...state.trackSolos];
      newSolos[track] = !newSolos[track];
      return { trackSolos: newSolos };
    }),

  clearPattern: () => set({ pattern: createEmptyPattern() }),

  randomizePattern: () =>
    set({
      pattern: Array.from({ length: TRACKS }, (_, trackIndex) =>
        Array.from({ length: STEPS }, () => {
          // Kick and snare: sparser. Hi-hats: denser.
          const density = trackIndex <= 1 ? 0.25 : trackIndex <= 3 ? 0.4 : 0.15;
          return Math.random() < density;
        })
      ),
    }),

  setMode: (mode) => set({ mode }),
  setPattern: (pattern) => set({ pattern }),
}));
