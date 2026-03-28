import * as Tone from 'tone';
import { DrumInstrument } from './types';

export function createHiphopKit(output: Tone.Gain): DrumInstrument[] {
  // Boomy kick
  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.08,
    octaves: 8,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.001, decay: 0.5, sustain: 0.01, release: 0.5 },
  }).connect(output);
  kick.volume.value = 2;

  // Snappy snare
  const snareMembrane = new Tone.MembraneSynth({
    pitchDecay: 0.02,
    octaves: 5,
    envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.12 },
  }).connect(output);
  const snareNoise = new Tone.NoiseSynth({
    noise: { type: 'pink' },
    envelope: { attack: 0.001, decay: 0.12, sustain: 0, release: 0.08 },
  }).connect(output);
  snareNoise.volume.value = -8;

  // Soft closed hat
  const hihatClosed = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.04, release: 0.01 },
    harmonicity: 5.1,
    modulationIndex: 28,
    resonance: 3500,
    octaves: 1,
  }).connect(output);
  hihatClosed.frequency.value = 300;
  hihatClosed.volume.value = -18;

  // Soft open hat
  const hihatOpen = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.25, release: 0.08 },
    harmonicity: 5.1,
    modulationIndex: 28,
    resonance: 3500,
    octaves: 1,
  }).connect(output);
  hihatOpen.frequency.value = 300;
  hihatOpen.volume.value = -18;

  // Tight clap
  const clapFilter = new Tone.Filter(1500, 'bandpass').connect(output);
  const clap = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.005, decay: 0.18, sustain: 0, release: 0.12 },
  }).connect(clapFilter);
  clap.volume.value = -6;

  const tomHi = new Tone.MembraneSynth({
    pitchDecay: 0.04,
    octaves: 3,
    envelope: { attack: 0.001, decay: 0.25, sustain: 0, release: 0.2 },
  }).connect(output);
  tomHi.volume.value = -4;

  const tomLo = new Tone.MembraneSynth({
    pitchDecay: 0.06,
    octaves: 4,
    envelope: { attack: 0.001, decay: 0.35, sustain: 0, release: 0.3 },
  }).connect(output);
  tomLo.volume.value = -4;

  // Vinyl scratch / rim
  const rim = new Tone.NoiseSynth({
    noise: { type: 'brown' },
    envelope: { attack: 0.001, decay: 0.02, sustain: 0, release: 0.02 },
  }).connect(output);
  rim.volume.value = -12;

  return [
    {
      trigger: (time) => kick.triggerAttackRelease('C1', '8n', time),
      dispose: () => kick.dispose(),
      setVolume: (db) => { kick.volume.value = db + 2; },
    },
    {
      trigger: (time) => {
        snareMembrane.triggerAttackRelease('D3', '16n', time);
        snareNoise.triggerAttackRelease('16n', time);
      },
      dispose: () => { snareMembrane.dispose(); snareNoise.dispose(); },
      setVolume: (db) => { snareMembrane.volume.value = db; snareNoise.volume.value = db - 8; },
    },
    {
      trigger: (time) => hihatClosed.triggerAttackRelease('16n', time),
      dispose: () => hihatClosed.dispose(),
      setVolume: (db) => { hihatClosed.volume.value = db - 18; },
    },
    {
      trigger: (time) => hihatOpen.triggerAttackRelease('8n', time),
      dispose: () => hihatOpen.dispose(),
      setVolume: (db) => { hihatOpen.volume.value = db - 18; },
    },
    {
      trigger: (time) => clap.triggerAttackRelease('16n', time),
      dispose: () => { clap.dispose(); clapFilter.dispose(); },
      setVolume: (db) => { clap.volume.value = db - 6; },
    },
    {
      trigger: (time) => tomHi.triggerAttackRelease('A3', '8n', time),
      dispose: () => tomHi.dispose(),
      setVolume: (db) => { tomHi.volume.value = db - 4; },
    },
    {
      trigger: (time) => tomLo.triggerAttackRelease('D2', '8n', time),
      dispose: () => tomLo.dispose(),
      setVolume: (db) => { tomLo.volume.value = db - 4; },
    },
    {
      trigger: (time) => rim.triggerAttackRelease('32n', time),
      dispose: () => rim.dispose(),
      setVolume: (db) => { rim.volume.value = db - 12; },
    },
  ];
}
