import * as Tone from 'tone';

export interface DrumInstrument {
  trigger: (time: number) => void;
  dispose: () => void;
  setVolume: (db: number) => void;
}

export type KitFactory = () => DrumInstrument[];

// Connect all instruments through a shared gain for master volume
export function createMasterChannel(): Tone.Gain {
  return new Tone.Gain(0.8).toDestination();
}
