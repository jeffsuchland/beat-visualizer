import { KitName, STEPS, TRACKS } from '../types';

const KIT_INDEX: Record<KitName, number> = {
  electronic: 0,
  hiphop: 1,
  lofi: 2,
  '808': 3,
};

const INDEX_KIT: KitName[] = ['electronic', 'hiphop', 'lofi', '808'];

export function encodePattern(
  pattern: boolean[][],
  tempo: number,
  kit: KitName
): string {
  // 8 tracks x 16 steps = 128 bits = 16 bytes
  const bytes = new Uint8Array(18);

  for (let track = 0; track < TRACKS; track++) {
    for (let step = 0; step < STEPS; step++) {
      if (pattern[track]?.[step]) {
        const bitIndex = track * STEPS + step;
        const byteIndex = Math.floor(bitIndex / 8);
        const bitOffset = bitIndex % 8;
        bytes[byteIndex] |= 1 << bitOffset;
      }
    }
  }

  // Tempo byte (offset from 60)
  bytes[16] = Math.max(0, Math.min(255, tempo - 60));
  // Kit byte
  bytes[17] = KIT_INDEX[kit] ?? 0;

  // Base64url encode
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodePattern(hash: string): {
  pattern: boolean[][];
  tempo: number;
  kit: KitName;
} | null {
  try {
    // Restore base64
    let b64 = hash.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';

    const binary = atob(b64);
    if (binary.length < 18) return null;

    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const pattern: boolean[][] = Array.from({ length: TRACKS }, () =>
      Array(STEPS).fill(false)
    );

    for (let track = 0; track < TRACKS; track++) {
      for (let step = 0; step < STEPS; step++) {
        const bitIndex = track * STEPS + step;
        const byteIndex = Math.floor(bitIndex / 8);
        const bitOffset = bitIndex % 8;
        pattern[track][step] = (bytes[byteIndex] & (1 << bitOffset)) !== 0;
      }
    }

    const tempo = bytes[16] + 60;
    const kit = INDEX_KIT[bytes[17]] ?? 'electronic';

    return { pattern, tempo, kit };
  } catch {
    return null;
  }
}
