import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import GiftBox from './components/GiftBox';
import RandomSelector from './components/RandomSelector';
import PrizeRevealOverlay from './components/PrizeRevealOverlay';
import FloatingParticles from './components/FloatingParticles';
import { pickRandomPrize } from './prizes';
import type { Prize } from './prizes';

type GamePhase = 'idle' | 'selecting' | 'revealing' | 'revealed';

const TOTAL_BOXES = 9;

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('idle');
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const [openedBox, setOpenedBox] = useState<number | null>(null);
  const [prize, setPrize] = useState<Prize | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [randomHighlight, setRandomHighlight] = useState(-1);
  const spinIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleSelectBox = useCallback(
    (index: number) => {
      if (gamePhase !== 'idle' && gamePhase !== 'selecting') return;

      setSelectedBox(index);
      setGamePhase('selecting');

      // Auto-reveal after a beat
      setTimeout(() => {
        const won = pickRandomPrize();
        setPrize(won);
        setOpenedBox(index);
        setGamePhase('revealing');

        // Show overlay after flip animation
        setTimeout(() => {
          setShowOverlay(true);
          setGamePhase('revealed');
        }, 800);
      }, 600);
    },
    [gamePhase]
  );

  const handleRandomSpin = useCallback(() => {
    if (gamePhase !== 'idle') return;

    setIsSpinning(true);
    setGamePhase('selecting');

    const totalSteps = 20 + Math.floor(Math.random() * 10);
    const finalBox = Math.floor(Math.random() * TOTAL_BOXES);
    let step = 0;

    const tick = () => {
      step++;
      // On last step, land on the final box
      const highlight = step >= totalSteps
        ? finalBox
        : Math.floor(Math.random() * TOTAL_BOXES);

      setRandomHighlight(highlight);
      setSelectedBox(highlight);

      if (step >= totalSteps) {
        // Done spinning — reveal the prize
        setIsSpinning(false);

        setTimeout(() => {
          const won = pickRandomPrize();
          setPrize(won);
          setOpenedBox(finalBox);
          setGamePhase('revealing');

          setTimeout(() => {
            setShowOverlay(true);
            setGamePhase('revealed');
          }, 800);
        }, 400);
        return;
      }

      // Speed: starts fast (60ms), slows down in the last 40% of steps
      const progress = step / totalSteps;
      const delay = progress < 0.6
        ? 60
        : 60 + (progress - 0.6) / 0.4 * 300; // ramps from 60ms to 360ms

      spinIntervalRef.current = setTimeout(tick, delay) as unknown as ReturnType<typeof setInterval>;
    };

    tick();
  }, [gamePhase]);

  const handleReset = useCallback(() => {
    setGamePhase('idle');
    setSelectedBox(null);
    setOpenedBox(null);
    setPrize(null);
    setShowOverlay(false);
    setIsSpinning(false);
    setRandomHighlight(-1);
    if (spinIntervalRef.current) clearTimeout(spinIntervalRef.current);
  }, []);

  const handleCloseOverlay = useCallback(() => {
    setShowOverlay(false);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-royal-950 via-royal-900 to-royal-950 overflow-hidden">
      {/* Ambient background */}
      <FloatingParticles />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[900px] lg:h-[900px] rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto w-full">
        <Header onReset={handleReset} hasPlayed={gamePhase === 'revealed'} />

        {/* Box grid */}
        <motion.div
          className="flex-1 flex items-center justify-center py-2 md:py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="grid grid-cols-3 gap-3 md:gap-5 lg:gap-6 w-full max-w-lg lg:max-w-2xl">
            {Array.from({ length: TOTAL_BOXES }, (_, i) => (
              <GiftBox
                key={i}
                index={i}
                isOpened={openedBox === i}
                isSelected={selectedBox === i}
                prize={openedBox === i ? prize : null}
                onSelect={() => handleSelectBox(i)}
                disabled={gamePhase !== 'idle'}
                gamePhase={gamePhase}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom controls */}
        <motion.div
          className="pb-4 md:pb-6 lg:pb-8 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {/* Divider */}
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="text-white/30 text-xs tracking-widest">HOẶC</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          <RandomSelector
            isSpinning={isSpinning}
            currentHighlight={randomHighlight}
            onSpin={handleRandomSpin}
            disabled={gamePhase !== 'idle'}
          />
        </motion.div>
      </div>

      {/* Prize overlay */}
      <PrizeRevealOverlay
        prize={prize}
        show={showOverlay}
        onClose={handleCloseOverlay}
      />
    </div>
  );
}
