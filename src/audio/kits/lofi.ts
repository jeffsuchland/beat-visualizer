import * as Tone from 'tone';
import { DrumInstrument } from './types';

export function createLofiKit(output: Tone.Gain): DrumInstrument[] {
  // Shared lo-fi filter
  const lofiFilter = new Tone.Filter(3500, 'lowpass').connect(output);

  // Muted kick
  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.06,
    octaves: 6,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.005, decay: 0.35, sustain: 0, release: 0.3 },
  }).connect(lofiFilter);
  kick.volume.value = -2;

  // Dusty snare
  const snareMembrane = new Tone.MembraneSynth({
    pitchDecay: 0.015,
    octaves: 3,
    envelope: { attack: 0.003, decay: 0.12, sustain: 0, release: 0.15 },
  }).connect(lofiFilter);
  const snareNoise = new Tone.NoiseSynth({
    noise: { type: 'pink' },
    envelope: { attack: 0.003, decay: 0.18, sustain: 0, release: 0.12 },
  }).connect(lofiFilter);
  snareNoise.volume.value = -12;

  // Soft hat
  const hihatClosed = new Tone.MetalSynth({
    envelope: { attack: 0.002, decay: 0.04, release: 0.01 },
    harmonicity: 4,
    modulationIndex: 20,
    resonance: 2500,
    octaves: 1,
  }).connect(lofiFilter);
  hihatClosed.frequency.value = 350;
  hihatClosed.volume.value = -20;

  const hihatOpen = new Tone.MetalSynth({
    envelope: { attack: 0.002, decay: 0.2, release: 0.08 },
    harmonicity: 4,
    modulationIndex: 20,
    resonance: 2500,
    octaves: 1,
  }).connect(lofiFilter);
  hihatOpen.frequency.value = 350;
  hihatOpen.volume.value = -20;

  // Vinyl crackle clap
  const clap = new Tone.NoiseSynth({
    noise: { type: 'brown' },
    envelope: { attack: 0.005, decay: 0.2, sustain: 0, release: 0.15 },
  }).connect(lofiFilter);
  clap.volume.value = -10;

  const tomHi = new Tone.MembraneSynth({
    pitchDecay: 0.04,
    octaves: 3,
    envelope: { attack: 0.003, decay: 0.2, sustain: 0, release: 0.2 },
  }).connect(lofiFilter);
  tomHi.volume.value = -8;

  const tomLo = new Tone.MembraneSynth({
    pitchDecay: 0.06,
    octaves: 4,
    envelope: { attack: 0.003, decay: 0.3, sustain: 0, release: 0.25 },
  }).connect(lofiFilter);
  tomLo.volume.value = -8;

  // Soft click
  const rim = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: { attack: 0.002, decay: 0.04, sustain: 0, release: 0.04 },
  }).connect(lofiFilter);
  rim.volume.value = -14;

  return [
    {
      trigger: (time) => kick.triggerAttackRelease('C1', '8n', time),
      dispose: () => { kick.dispose(); lofiFilter.dispose(); },
      setVolume: (db) => { kick.volume.value = db - 2; },
    },
    {
      trigger: (time) => {
        snareMembrane.triggerAttackRelease('C3', '16n', time);
        snareNoise.triggerAttackRelease('16n', time);
      },
      dispose: () => { snareMembrane.dispose(); snareNoise.dispose(); },
      setVolume: (db) => { snareMembrane.volume.value = db; snareNoise.volume.value = db - 12; },
    },
    {
      trigger: (time) => hihatClosed.triggerAttackRelease('16n', time),
      dispose: () => hihatClosed.dispose(),
      setVolume: (db) => { hihatClosed.volume.value = db - 20; },
    },
    {
      trigger: (time) => hihatOpen.triggerAttackRelease('8n', time),
      dispose: () => hihatOpen.dispose(),
      setVolume: (db) => { hihatOpen.volume.value = db - 20; },
    },
    {
      trigger: (time) => clap.triggerAttackRelease('16n', time),
      dispose: () => clap.dispose(),
      setVolume: (db) => { clap.volume.value = db - 10; },
    },
    {
      trigger: (time) => tomHi.triggerAttackRelease('G3', '8n', time),
      dispose: () => tomHi.dispose(),
      setVolume: (db) => { tomHi.volume.value = db - 8; },
    },
    {
      trigger: (time) => tomLo.triggerAttackRelease('C2', '8n', time),
      dispose: () => tomLo.dispose(),
      setVolume: (db) => { tomLo.volume.value = db - 8; },
    },
    {
      trigger: (time) => rim.triggerAttackRelease('C5', '32n', time),
      dispose: () => rim.dispose(),
      setVolume: (db) => { rim.volume.value = db - 14; },
    },
  ];
}
