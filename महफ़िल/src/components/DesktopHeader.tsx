import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TimePhaseConfig } from '../utils/timeShift';

interface DesktopHeaderProps {
  currentConfig?: TimePhaseConfig;
}

export const DesktopHeader: React.FC<DesktopHeaderProps> = ({ currentConfig }) => {
  const hindiName = currentConfig?.hindiName || 'गोधूलि';
  const name = currentConfig?.name || 'Sunset Glow';
  const tagline = currentConfig?.tagline || 'जहाँ शाम ठहर जाती है…';

  return (
    <motion.header
      id="desktop-mehfil-header"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="hidden md:flex absolute top-6 left-8 lg:top-7 lg:left-10 z-20 flex-col items-start select-none pointer-events-none"
    >
      {/* Main Title Row */}
      <div className="flex items-baseline space-x-3">
        <h1
          id="main-title-devanagari"
          className="font-rozha text-4xl lg:text-5xl text-[#fff5e1] tracking-wider leading-none drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] gold-glow-subtle"
        >
          महफ़िल
        </h1>
        
        {/* Dynamic Theme Badge in Elegant Calligraphy */}
        <AnimatePresence mode="wait">
          <motion.span
            key={currentConfig?.id || 'sunset'}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.4 }}
            id="royal-theme-badge"
            className="text-[#ebd18e] font-serif text-xs lg:text-sm tracking-widest uppercase border border-[#c5a059]/40 bg-black/35 px-2.5 py-0.5 rounded-full shadow-md backdrop-blur-sm"
          >
            {hindiName} • {name}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Dynamic Poetic Tagline */}
      <AnimatePresence mode="wait">
        <motion.p
          key={tagline}
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 2 }}
          transition={{ duration: 0.4 }}
          id="desktop-header-tagline"
          className="font-devanagari text-xs lg:text-sm text-[#dfd2be]/90 tracking-wider mt-1.5 font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]"
        >
          {tagline}
        </motion.p>
      </AnimatePresence>

      {/* Hairline Golden Divider */}
      <div
        id="header-divider"
        className="w-28 h-[1px] bg-gradient-to-r from-[#ffd977]/60 via-[#c5a059]/30 to-transparent mt-2"
      />
    </motion.header>
  );
};

