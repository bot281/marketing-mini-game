import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { Prize } from '../prizes';

interface PrizeRevealOverlayProps {
  prize: Prize | null;
  show: boolean;
  onClose: () => void;
}

export default function PrizeRevealOverlay({ prize, show, onClose }: PrizeRevealOverlayProps) {
  useEffect(() => {
    if (show && prize) {
      const duration = prize.tier === 'grand' ? 5000 : 3000;
      const end = Date.now() + duration;

      const colors =
        prize.tier === 'grand'
          ? ['#fbbf24', '#f59e0b', '#d97706', '#ffffff']
          : prize.tier === 'first'
          ? ['#f97316', '#fbbf24', '#ffffff']
          : ['#06b6d4', '#8b5cf6', '#ec4899', '#ffffff'];

      const frame = () => {
        confetti({
          particleCount: prize.tier === 'grand' ? 8 : 4,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 },
          colors,
        });
        confetti({
          particleCount: prize.tier === 'grand' ? 8 : 4,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 },
          colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      // Initial big burst
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors,
        scalar: 1.5,
      });

      // Side cannons
      setTimeout(() => {
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 80,
          origin: { x: 0, y: 0.7 },
          colors,
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 80,
          origin: { x: 1, y: 0.7 },
          colors,
        });
      }, 300);

      requestAnimationFrame(frame);

      // Grand prize gets extra firework bursts
      if (prize.tier === 'grand') {
        const bursts = [500, 1000, 1500, 2500, 3500];
        bursts.forEach((delay) => {
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 360,
              origin: { x: Math.random(), y: Math.random() * 0.5 },
              colors,
              scalar: 2,
              gravity: 0.5,
              ticks: 200,
            });
          }, delay);
        });
      }
    }
  }, [show, prize]);

  if (!prize) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />

          {/* Expanding rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2 pointer-events-none"
              style={{ borderColor: prize.glowColor }}
              initial={{ width: 0, height: 0, opacity: 0.8 }}
              animate={{
                width: [0, 800],
                height: [0, 800],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.4,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Main card */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-4 md:gap-6 p-8 md:p-12 lg:p-16"
            initial={{ scale: 0, rotateY: 180 }}
            animate={{ scale: 1, rotateY: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, delay: 0.1 }}
          >
            {/* Glow background */}
            <motion.div
              className="absolute inset-0 rounded-3xl blur-3xl"
              style={{ background: prize.glowColor }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Card content */}
            <div
              className={`
                relative rounded-3xl bg-gradient-to-br ${prize.color} p-1
              `}
              style={{
                boxShadow: `0 0 60px ${prize.glowColor}, 0 0 120px ${prize.glowColor}`,
              }}
            >
              <div className="rounded-3xl bg-royal-950/80 backdrop-blur-xl px-8 py-10 md:px-16 md:py-14 lg:px-24 lg:py-20 flex flex-col items-center gap-4 md:gap-6">
                {/* Tier label */}
                <motion.div
                  className="text-sm md:text-base lg:text-lg font-semibold tracking-[0.3em] uppercase text-gold-400"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  CHÚC MỪNG BẠN!
                </motion.div>

                {/* Big emoji */}
                <motion.div
                  className="text-7xl md:text-8xl lg:text-9xl"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: [0, 1.3, 1], rotate: [-30, 10, 0] }}
                  transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
                >
                  {prize.emoji}
                </motion.div>

                {/* Prize name */}
                <motion.h2
                  className={`
                    text-3xl md:text-4xl lg:text-6xl font-display font-black
                    bg-gradient-to-r ${prize.color} bg-clip-text text-transparent
                  `}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring' }}
                >
                  {prize.name}
                </motion.h2>

                {/* Description */}
                <motion.p
                  className="text-lg md:text-xl lg:text-3xl text-white/90 font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  {prize.description}
                </motion.p>

                {/* CTA */}
                <motion.button
                  className={`
                    mt-4 px-8 py-3 md:px-12 md:py-4 rounded-full text-base md:text-lg font-bold
                    bg-gradient-to-r ${prize.color} text-white
                    shadow-lg hover:shadow-2xl transition-shadow
                  `}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                >
                  NHẬN NGAY
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
