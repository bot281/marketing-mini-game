import { motion } from 'framer-motion';

interface HeaderProps {
  onReset: () => void;
  hasPlayed: boolean;
}

export default function Header({ onReset, hasPlayed }: HeaderProps) {
  return (
    <motion.header
      className="text-center py-4 md:py-6 lg:py-8 relative"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Event branding */}
      <motion.div
        className="text-xs md:text-sm lg:text-base tracking-[0.4em] uppercase text-gold-400/70 font-medium mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        SỰ KIỆN MỞ BÁN ĐẶC BIỆT
      </motion.div>

      {/* Main title */}
      <motion.h1
        className="text-4xl md:text-5xl lg:text-7xl font-display font-black"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
      >
        <span className="bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500 bg-clip-text text-transparent animate-shimmer">
          HỘP QUÀ MAY MẮN
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-sm md:text-base lg:text-xl text-white/50 mt-2 font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Chọn một hộp quà hoặc quay ngẫu nhiên để nhận phần thưởng!
      </motion.p>

      {/* Reset button */}
      {hasPlayed && (
        <motion.button
          className="absolute top-4 right-4 md:top-6 md:right-6 text-sm text-white/40 hover:text-white/80 transition-colors border border-white/10 hover:border-white/30 rounded-full px-4 py-2"
          onClick={onReset}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          CHƠI LẠI
        </motion.button>
      )}
    </motion.header>
  );
}
