import * as Tone from 'tone';
import { DrumInstrument } from './types';

export function create808Kit(output: Tone.Gain): DrumInstrument[] {
  // Deep 808 kick with long sustain
  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.08,
    octaves: 10,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.001, decay: 0.8, sustain: 0.01, release: 0.8 },
  }).connect(output);
  kick.volume.value = 3;

  // Sharp 808 snare
  const snareMembrane = new Tone.MembraneSynth({
    pitchDecay: 0.01,
    octaves: 5,
    envelope: { attack: 0.001, decay: 0.12, sustain: 0, release: 0.1 },
  }).connect(output);
  const snareNoise = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.1 },
  }).connect(output);
  snareNoise.volume.value = -6;

  // Tight 808 hat
  const hihatClosed = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.03, release: 0.01 },
    harmonicity: 5.1,
    modulationIndex: 40,
    resonance: 5000,
    octaves: 1.5,
  }).connect(output);
  hihatClosed.frequency.value = 500;
  hihatClosed.volume.value = -16;

  const hihatOpen = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.4, release: 0.15 },
    harmonicity: 5.1,
    modulationIndex: 40,
    resonance: 5000,
    octaves: 1.5,
  }).connect(output);
  hihatOpen.frequency.value = 500;
  hihatOpen.volume.value = -16;

  // 808 clap with reverb-like tail
  const clapFilter = new Tone.Filter(2000, 'bandpass').connect(output);
  const clap = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.25, sustain: 0, release: 0.2 },
  }).connect(clapFilter);
  clap.volume.value = -5;

  // 808 cowbell (using metal synth)
  const cowbell = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.15, release: 0.05 },
    harmonicity: 3,
    modulationIndex: 8,
    resonance: 2000,
    octaves: 0.5,
  }).connect(output);
  cowbell.frequency.value = 560;
  cowbell.volume.value = -12;

  // 808 bass tom
  const tomLo = new Tone.MembraneSynth({
    pitchDecay: 0.07,
    octaves: 6,
    envelope: { attack: 0.001, decay: 0.4, sustain: 0, release: 0.35 },
  }).connect(output);
  tomLo.volume.value = -3;

  // 808 rimshot
  const rim = new Tone.Synth({
    oscillator: { type: 'square' },
    envelope: { attack: 0.001, decay: 0.02, sustain: 0, release: 0.02 },
  }).connect(output);
  rim.volume.value = -10;

  return [
    {
      trigger: (time) => kick.triggerAttackRelease('C1', '4n', time),
      dispose: () => kick.dispose(),
      setVolume: (db) => { kick.volume.value = db + 3; },
    },
    {
      trigger: (time) => {
        snareMembrane.triggerAttackRelease('E3', '16n', time);
        snareNoise.triggerAttackRelease('16n', time);
      },
      dispose: () => { snareMembrane.dispose(); snareNoise.dispose(); },
      setVolume: (db) => { snareMembrane.volume.value = db; snareNoise.volume.value = db - 6; },
    },
    {
      trigger: (time) => hihatClosed.triggerAttackRelease('16n', time),
      dispose: () => hihatClosed.dispose(),
      setVolume: (db) => { hihatClosed.volume.value = db - 16; },
    },
    {
      trigger: (time) => hihatOpen.triggerAttackRelease('8n', time),
      dispose: () => hihatOpen.dispose(),
      setVolume: (db) => { hihatOpen.volume.value = db - 16; },
    },
    {
      trigger: (time) => clap.triggerAttackRelease('16n', time),
      dispose: () => { clap.dispose(); clapFilter.dispose(); },
      setVolume: (db) => { clap.volume.value = db - 5; },
    },
    {
      trigger: (time) => cowbell.triggerAttackRelease('8n', time),
      dispose: () => cowbell.dispose(),
      setVolume: (db) => { cowbell.volume.value = db - 12; },
    },
    {
      trigger: (time) => tomLo.triggerAttackRelease('C2', '8n', time),
      dispose: () => tomLo.dispose(),
      setVolume: (db) => { tomLo.volume.value = db - 3; },
    },
    {
      trigger: (time) => rim.triggerAttackRelease('B5', '32n', time),
      dispose: () => rim.dispose(),
      setVolume: (db) => { rim.volume.value = db - 10; },
    },
  ];
}
