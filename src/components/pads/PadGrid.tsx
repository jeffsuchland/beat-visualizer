import { motion } from 'motion/react';
import { TRACK_NAMES, TRACKS } from '../../types';
import { getTrackColor } from '../../utils/colors';
import { triggerInstrument } from '../../audio/engine';
import * as Tone from 'tone';

export function PadGrid() {
  const handlePadHit = async (trackIndex: number) => {
    await Tone.start();
    triggerInstrument(trackIndex);
  };

  return (
    <div className="glass-panel p-4">
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {Array.from({ length: TRACKS }, (_, i) => {
          const color = getTrackColor(i);
          return (
            <motion.button
              key={i}
              className="aspect-square rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${color}20, ${color}10)`,
                border: `2px solid ${color}40`,
              }}
              whileHover={{
                borderColor: color,
                boxShadow: `0 0 20px ${color}30`,
              }}
              whileTap={{
                scale: 0.9,
                boxShadow: `0 0 30px ${color}60, inset 0 0 20px ${color}20`,
                background: `linear-gradient(135deg, ${color}40, ${color}20)`,
              }}
              onPointerDown={() => handlePadHit(i)}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
              />
              <span className="text-xs font-medium" style={{ color }}>
                {TRACK_NAMES[i]}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
