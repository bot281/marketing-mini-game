import { motion } from 'framer-motion';
import type { Prize } from '../prizes';

interface GiftBoxProps {
  index: number;
  isOpened: boolean;
  isSelected: boolean;
  prize: Prize | null;
  onSelect: () => void;
  disabled: boolean;
  gamePhase: 'idle' | 'selecting' | 'revealing' | 'revealed';
}

export default function GiftBox({
  index,
  isOpened,
  isSelected,
  prize,
  onSelect,
  disabled,
  gamePhase,
}: GiftBoxProps) {
  const boxNumber = index + 1;

  return (
    <motion.div
      className="perspective-1000 cursor-pointer"
      whileHover={!disabled ? { scale: 1.08, y: -5 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 200 }}
      onClick={() => !disabled && onSelect()}
    >
      <div
        className={`
          relative w-full aspect-square preserve-3d transition-transform duration-700
          ${isOpened ? 'rotate-y-180' : ''}
        `}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front - Gift Box */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div
            className={`
              w-full h-full rounded-2xl flex flex-col items-center justify-center gap-2
              border-2 transition-all duration-300
              ${
                isSelected && gamePhase === 'selecting'
                  ? 'border-gold-400 bg-gradient-to-br from-gold-500/20 to-amber-600/20 animate-pulse-glow'
                  : disabled && !isSelected
                  ? 'border-white/5 bg-white/3 opacity-40'
                  : 'border-white/10 bg-gradient-to-br from-white/8 to-white/3 hover:border-gold-400/50 hover:from-white/12 hover:to-white/6'
              }
            `}
          >
            {/* Box icon */}
            <motion.div
              className="text-4xl md:text-5xl lg:text-6xl"
              animate={
                isSelected && gamePhase === 'selecting'
                  ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }
                  : {}
              }
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              🎁
            </motion.div>

            {/* Box number */}
            <div
              className={`
                text-lg md:text-xl lg:text-2xl font-bold font-display
                ${isSelected ? 'text-gold-400' : 'text-white/60'}
              `}
            >
              #{boxNumber}
            </div>

            {/* Shimmer overlay */}
            {!disabled && (
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-0 animate-shimmer opacity-20"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(251,191,36,0.3), transparent)',
                    backgroundSize: '200% 100%',
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Back - Prize Reveal */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden rotate-y-180"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {prize && (
            <div
              className={`
                w-full h-full rounded-2xl flex flex-col items-center justify-center gap-1 p-2
                bg-gradient-to-br ${prize.color} border-2 border-white/30
              `}
              style={{
                boxShadow: `0 0 30px ${prize.glowColor}, 0 0 60px ${prize.glowColor}`,
              }}
            >
              <motion.div
                className="text-4xl md:text-5xl lg:text-6xl"
                initial={{ scale: 0, rotate: -180 }}
                animate={isOpened ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              >
                {prize.emoji}
              </motion.div>
              <motion.div
                className="text-xs md:text-sm font-bold text-white drop-shadow-lg text-center leading-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={isOpened ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                {prize.name}
              </motion.div>
              <motion.div
                className="text-[10px] md:text-xs text-white/90 text-center leading-tight"
                initial={{ opacity: 0 }}
                animate={isOpened ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                {prize.description}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
