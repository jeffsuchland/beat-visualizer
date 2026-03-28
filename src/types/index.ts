export type KitName = 'electronic' | 'hiphop' | 'lofi' | '808';

export interface InstrumentConfig {
  name: string;
  create: () => {
    triggerAttackRelease: (duration: string, time: number) => void;
    triggerAttack: (time?: number) => void;
    triggerRelease: (time?: number) => void;
    dispose: () => void;
    volume: { value: number };
    connect: (destination: unknown) => unknown;
    toDestination: () => unknown;
  };
}

export interface Kit {
  name: KitName;
  label: string;
  instruments: InstrumentConfig[];
}

export const TRACK_NAMES = [
  'Kick',
  'Snare',
  'HH Closed',
  'HH Open',
  'Clap',
  'Tom Hi',
  'Tom Lo',
  'Rim',
] as const;

export const TRACK_COLORS = [
  '#ff006e', // Kick - Hot pink
  '#ff5400', // Snare - Orange
  '#ffbe0b', // HH Closed - Yellow
  '#06d6a0', // HH Open - Mint
  '#118ab2', // Clap - Cyan
  '#7b2ff7', // Tom Hi - Purple
  '#f72585', // Tom Lo - Magenta
  '#4cc9f0', // Rim - Light blue
] as const;

export const STEPS = 16;
export const TRACKS = 8;
