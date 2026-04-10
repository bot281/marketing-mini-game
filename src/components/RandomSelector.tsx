import { motion } from 'framer-motion';

interface RandomSelectorProps {
  isSpinning: boolean;
  currentHighlight: number;
  onSpin: () => void;
  disabled: boolean;
}

export default function RandomSelector({
  isSpinning,
  onSpin,
  disabled,
}: RandomSelectorProps) {
  return (
    <motion.button
      className={`
        relative px-8 py-4 md:px-12 md:py-5 rounded-full text-lg md:text-xl font-bold
        overflow-hidden transition-all
        ${
          disabled
            ? 'bg-white/10 text-white/30 cursor-not-allowed'
            : 'bg-gradient-to-r from-gold-400 via-amber-400 to-gold-500 text-royal-950 hover:shadow-[0_0_40px_rgba(251,191,36,0.5)]'
        }
      `}
      onClick={onSpin}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {/* Shimmer */}
      {!disabled && (
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
            backgroundSize: '200% 100%',
          }}
          animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      )}

      <span className="relative z-10 flex items-center gap-3">
        {isSpinning ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
            >
              🎰
            </motion.span>
            ĐANG CHỌN...
          </>
        ) : (
          <>
            🎲 THỬ VẬN MAY? QUAY NGẪU NHIÊN!
          </>
        )}
      </span>
    </motion.button>
  );
}
