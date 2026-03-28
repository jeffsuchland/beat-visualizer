import * as Tone from 'tone';
import { DrumInstrument } from './types';

export function createElectronicKit(output: Tone.Gain): DrumInstrument[] {
  // 0: Kick
  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 7,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 0.4 },
  }).connect(output);

  // 1: Snare (membrane + noise)
  const snareMembrane = new Tone.MembraneSynth({
    pitchDecay: 0.01,
    octaves: 4,
    envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.1 },
  }).connect(output);
  const snareNoise = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.15, sustain: 0, release: 0.1 },
  }).connect(output);
  snareNoise.volume.value = -10;

  // 2: Closed Hi-Hat
  const hihatClosed = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.05, release: 0.01 },
    harmonicity: 5.1,
    modulationIndex: 32,
    resonance: 4000,
    octaves: 1.5,
  }).connect(output);
  hihatClosed.frequency.value = 400;
  hihatClosed.volume.value = -15;

  // 3: Open Hi-Hat
  const hihatOpen = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.3, release: 0.1 },
    harmonicity: 5.1,
    modulationIndex: 32,
    resonance: 4000,
    octaves: 1.5,
  }).connect(output);
  hihatOpen.frequency.value = 400;
  hihatOpen.volume.value = -15;

  // 4: Clap (noise burst)
  const clapFilter = new Tone.Filter(1200, 'bandpass').connect(output);
  const clap = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.15, sustain: 0, release: 0.1 },
  }).connect(clapFilter);
  clap.volume.value = -8;

  // 5: Tom High
  const tomHi = new Tone.MembraneSynth({
    pitchDecay: 0.03,
    octaves: 4,
    envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.2 },
  }).connect(output);
  tomHi.volume.value = -6;

  // 6: Tom Low
  const tomLo = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 5,
    envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.3 },
  }).connect(output);
  tomLo.volume.value = -6;

  // 7: Rim
  const rim = new Tone.Synth({
    oscillator: { type: 'triangle' },
    envelope: { attack: 0.001, decay: 0.03, sustain: 0, release: 0.03 },
  }).connect(output);
  rim.volume.value = -10;

  return [
    {
      trigger: (time: number) => kick.triggerAttackRelease('C1', '8n', time),
      dispose: () => kick.dispose(),
      setVolume: (db: number) => { kick.volume.value = db; },
    },
    {
      trigger: (time: number) => {
        snareMembrane.triggerAttackRelease('C3', '16n', time);
        snareNoise.triggerAttackRelease('16n', time);
      },
      dispose: () => { snareMembrane.dispose(); snareNoise.dispose(); },
      setVolume: (db: number) => { snareMembrane.volume.value = db; snareNoise.volume.value = db - 10; },
    },
    {
      trigger: (time: number) => hihatClosed.triggerAttackRelease('16n', time),
      dispose: () => hihatClosed.dispose(),
      setVolume: (db: number) => { hihatClosed.volume.value = db - 15; },
    },
    {
      trigger: (time: number) => hihatOpen.triggerAttackRelease('8n', time),
      dispose: () => hihatOpen.dispose(),
      setVolume: (db: number) => { hihatOpen.volume.value = db - 15; },
    },
    {
      trigger: (time: number) => clap.triggerAttackRelease('16n', time),
      dispose: () => { clap.dispose(); clapFilter.dispose(); },
      setVolume: (db: number) => { clap.volume.value = db - 8; },
    },
    {
      trigger: (time: number) => tomHi.triggerAttackRelease('G3', '8n', time),
      dispose: () => tomHi.dispose(),
      setVolume: (db: number) => { tomHi.volume.value = db - 6; },
    },
    {
      trigger: (time: number) => tomLo.triggerAttackRelease('C2', '8n', time),
      dispose: () => tomLo.dispose(),
      setVolume: (db: number) => { tomLo.volume.value = db - 6; },
    },
    {
      trigger: (time: number) => rim.triggerAttackRelease('A5', '32n', time),
      dispose: () => rim.dispose(),
      setVolume: (db: number) => { rim.volume.value = db - 10; },
    },
  ];
}
