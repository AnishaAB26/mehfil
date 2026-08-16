import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TimePhaseConfig } from '../utils/timeShift';

interface MobileHeaderProps {
  currentConfig?: TimePhaseConfig;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ currentConfig }) => {
  const hindiName = currentConfig?.hindiName || 'गोधूलि';
  const name = currentConfig?.name || 'Sunset Glow';
  const tagline = currentConfig?.tagline || 'जहाँ शाम ठहर जाती है…';

  return (
    <motion.div
      id="mobile-mehfil-header"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="flex md:hidden absolute top-5 sm:top-7 inset-x-0 z-20 flex-col items-center justify-center text-center select-none pointer-events-none px-4"
    >
      {/* Mobile Title */}
      <h1
        id="mobile-title-devanagari"
        className="font-rozha text-3xl sm:text-4xl text-[#f5ebd7] tracking-[0.12em] leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
      >
        महफ़िल
      </h1>

      {/* Mobile Theme Badge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentConfig?.id || 'sunset'}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex items-center space-x-1.5"
        >
          <span className="font-serif text-[11px] sm:text-xs text-[#ebd18e] bg-black/40 border border-[#c5a059]/40 px-2 py-0.5 rounded-full shadow backdrop-blur-sm tracking-wider uppercase">
            {hindiName} • {name}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Mobile Subtitle */}
      <AnimatePresence mode="wait">
        <motion.p
          key={tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          id="mobile-subtitle-devanagari"
          className="font-devanagari text-[11px] sm:text-xs text-[#dfd2be]/90 tracking-[0.08em] mt-1 font-light drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
        >
          {tagline}
        </motion.p>
      </AnimatePresence>

      {/* Subtle Antique-Gold Hairline Accent */}
      <div
        id="mobile-header-accent"
        className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#ffd977]/50 to-transparent mt-1.5"
      />
    </motion.div>
  );
};
