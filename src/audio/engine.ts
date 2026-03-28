import * as Tone from 'tone';
import { useSequencerStore } from '../stores/useSequencerStore';
import { DrumInstrument, createMasterChannel } from './kits/types';
import { KitName } from '../types';
import { createElectronicKit } from './kits/electronic';
import { createHiphopKit } from './kits/hiphop';
import { createLofiKit } from './kits/lofi';
import { create808Kit } from './kits/eightOhEight';

let instruments: DrumInstrument[] = [];
let masterGain: Tone.Gain | null = null;
let sequence: Tone.Sequence | null = null;
let currentKitName: KitName | null = null;

function createKit(name: KitName, output: Tone.Gain): DrumInstrument[] {
  switch (name) {
    case 'electronic': return createElectronicKit(output);
    case 'hiphop': return createHiphopKit(output);
    case 'lofi': return createLofiKit(output);
    case '808': return create808Kit(output);
  }
}

export function initEngine() {
  if (masterGain) return;
  masterGain = createMasterChannel();
  loadKit('electronic');
}

export function loadKit(name: KitName) {
  if (name === currentKitName) return;

  // Dispose old instruments
  instruments.forEach((inst) => inst.dispose());

  if (!masterGain) {
    masterGain = createMasterChannel();
  }

  instruments = createKit(name, masterGain);
  currentKitName = name;
}

export function setMasterVolume(volume: number) {
  if (masterGain) {
    masterGain.gain.value = volume;
  }
}

export function triggerInstrument(trackIndex: number) {
  if (instruments[trackIndex]) {
    instruments[trackIndex].trigger(Tone.now());
  }
}

export async function startPlayback() {
  await Tone.start();
  const state = useSequencerStore.getState();

  // Ensure kit is loaded
  if (state.currentKit !== currentKitName) {
    loadKit(state.currentKit);
  }

  // Dispose existing sequence
  if (sequence) {
    sequence.dispose();
  }

  const steps = [...Array(16).keys()];

  sequence = new Tone.Sequence(
    (time, step) => {
      const state = useSequencerStore.getState();
      state.setCurrentStep(step);

      const hasSolo = state.trackSolos.some((s) => s);

      state.pattern.forEach((track, trackIndex) => {
        if (!track[step]) return;

        // Check mute/solo
        if (state.trackMutes[trackIndex]) return;
        if (hasSolo && !state.trackSolos[trackIndex]) return;

        if (instruments[trackIndex]) {
          instruments[trackIndex].trigger(time);
        }
      });
    },
    steps,
    '16n'
  );

  Tone.getTransport().bpm.value = state.tempo;
  Tone.getTransport().start();
  sequence.start(0);
  useSequencerStore.getState().setPlaying(true);
}

export function stopPlayback() {
  if (sequence) {
    sequence.stop();
    sequence.dispose();
    sequence = null;
  }
  Tone.getTransport().stop();
  Tone.getTransport().position = 0;
  useSequencerStore.getState().setPlaying(false);
  useSequencerStore.getState().setCurrentStep(-1);
}

export function updateTempo(bpm: number) {
  Tone.getTransport().bpm.value = bpm;
}

export function getAnalyserNode(): AnalyserNode | null {
  const ctx = Tone.getContext().rawContext;
  if (!ctx) return null;

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;

  if (masterGain) {
    // Connect master gain to analyser
    const toneAnalyser = Tone.getContext().createAnalyser();
    masterGain.connect(toneAnalyser);
    return toneAnalyser as unknown as AnalyserNode;
  }

  return null;
}

// Return the raw Tone.js destination for analyser connection
export function getMasterGain(): Tone.Gain | null {
  return masterGain;
}
