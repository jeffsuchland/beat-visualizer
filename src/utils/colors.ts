import { TRACK_COLORS } from '../types';

export function getTrackColor(index: number): string {
  return TRACK_COLORS[index] || '#ffffff';
}

export function getTrackColorWithAlpha(index: number, alpha: number): string {
  const hex = getTrackColor(index);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
