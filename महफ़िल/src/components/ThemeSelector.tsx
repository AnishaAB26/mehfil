import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Sunset,
  Moon,
  Sparkles,
  Feather,
  Clock,
  Check,
  X,
  Palette,
} from 'lucide-react';
import { TimePhaseId, TimePhaseConfig, TIME_PHASES } from '../utils/timeShift';

interface ThemeSelectorProps {
  activePhaseId: TimePhaseId;
  currentConfig: TimePhaseConfig;
  isAuto: boolean;
  onSelectPhase: (phase: TimePhaseId | 'auto') => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  activePhaseId,
  currentConfig,
  isAuto,
  onSelectPhase,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Keyboard shortcut 'T' for theme toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const getPhaseIcon = (type: string) => {
    switch (type) {
      case 'sunset':
        return <Sunset className="w-4 h-4 text-orange-400" />;
      case 'moon':
        return <Moon className="w-4 h-4 text-sky-300" />;
      case 'sun':
        return <Sun className="w-4 h-4 text-amber-400" />;
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-indigo-300" />;
      case 'feather':
        return <Feather className="w-4 h-4 text-rose-300" />;
      default:
        return <Palette className="w-4 h-4 text-[#ecd18e]" />;
    }
  };

  const themeOptions: Array<{
    id: TimePhaseId | 'auto';
    name: string;
    hindiName: string;
    desc: string;
    icon: React.ReactNode;
    swatch: string;
  }> = [
    {
      id: 'sunset',
      name: 'Sunset Glow',
      hindiName: 'गोधूलि',
      desc: 'डूबता सूरज, केसरिया आसमाँ और सुनहरी शाम',
      icon: <Sunset className="w-4 h-4 text-orange-400" />,
      swatch: 'linear-gradient(135deg, #e65c00 0%, #f9d423 100%)',
    },
    {
      id: 'midnight',
      name: 'Midnight Moonlit',
      hindiName: 'माहताब',
      desc: 'चांदनी रात, सुरमई निशा और जगमगाते दीये',
      icon: <Moon className="w-4 h-4 text-sky-300" />,
      swatch: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    },
    {
      id: 'day',
      name: 'Golden Hour',
      hindiName: 'सुनहरी धूप',
      desc: 'धूप, झरोखों से छनती किरणें और शाही शान',
      icon: <Sun className="w-4 h-4 text-amber-400" />,
      swatch: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
    },
    {
      id: 'twilight',
      name: 'Twilight Indigo',
      hindiName: 'नीलमणि शाम',
      desc: 'शफ़क़-ए-शाम और झिलमिलाते झाड़-फानूस',
      icon: <Sparkles className="w-4 h-4 text-indigo-300" />,
      swatch: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
    },
    {
      id: 'dawn',
      name: 'Dawn Mist',
      hindiName: 'सुबह-ए-बनारस',
      desc: 'प्रातःकाल की पहली किरण और गुलाबी कुहासा',
      icon: <Feather className="w-4 h-4 text-rose-300" />,
      swatch: 'linear-gradient(135deg, #c33764 0%, #1d2671 100%)',
    },
    {
      id: 'auto',
      name: 'Live Real-Time',
      hindiName: 'स्वचालित घड़ी',
      desc: 'आपके स्थानीय समय के अनुसार स्वचालित प्रकाश',
      icon: <Clock className="w-4 h-4 text-[#ecd18e]" />,
      swatch: 'linear-gradient(135deg, #dfbe73 0%, #141e30 100%)',
    },
  ];

  return (
    <div
      id="theme-selector-root"
      ref={dropdownRef}
      className="absolute top-4 right-3 sm:top-7 sm:right-8 z-30 select-none"
    >
      {/* Trigger Button: Single Icon Logo on Mobile, Full Pill on Desktop */}
      <motion.button
        id="theme-selector-trigger-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center p-0 sm:px-3.5 sm:py-2 rounded-full mehfil-glass border border-[#c5a059]/40 hover:border-[#c5a059]/70 text-[#f5ebd7] shadow-xl transition-all cursor-pointer group"
        title="Change Haveli Mood & Lighting (Shortcut: T)"
        aria-label="Change Haveli Theme Mood"
      >
        <span
          className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(235,209,142,0.8)] hidden sm:inline-block mr-2"
          style={{ background: isAuto ? 'linear-gradient(135deg, #dfbe73, #8a6c30)' : currentConfig.swatchGradient }}
        />
        <div className="flex items-center justify-center sm:space-x-1.5">
          {isAuto ? (
            <Clock className="w-5 h-5 sm:w-3.5 sm:h-3.5 text-[#ecd18e]" />
          ) : (
            <span className="[&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-4 sm:[&>svg]:h-4 flex items-center justify-center">
              {getPhaseIcon(currentConfig.iconType)}
            </span>
          )}
          <span className="font-serif text-xs sm:text-sm text-[#fff5e1] font-medium tracking-wide hidden sm:inline">
            {isAuto ? 'Live: ' + currentConfig.name : currentConfig.name}
          </span>
        </div>
        <span className="font-devanagari text-[11px] text-[#ebd18e]/80 hidden sm:inline pl-1 border-l border-[#c5a059]/30 ml-1.5">
          {currentConfig.hindiName}
        </span>
      </motion.button>

      {/* Aesthetic Moods Modal / Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="theme-selector-menu"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-2 sm:mt-3 w-[calc(100vw-1.5rem)] max-w-sm sm:w-96 rounded-2xl mehfil-glass border border-[#c5a059]/45 shadow-2xl p-3.5 sm:p-5 overflow-hidden z-40"
          >
            {/* Header shine */}
            <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#ffd977]/60 to-transparent" />

            {/* Title Row */}
            <div className="flex items-center justify-between pb-3 border-b border-[#c5a059]/20">
              <div className="flex items-center space-x-2">
                <Palette className="w-4 h-4 text-[#ebd18e]" />
                <div>
                  <h2 className="font-rozha text-base sm:text-lg text-[#fff5e1] tracking-wide leading-tight">
                    हवेली का माहौल
                  </h2>
                  <p className="font-serif text-[11px] text-[#ebd18e]/75">
                    Haveli Moods & Palace Lighting
                  </p>
                </div>
              </div>
              <button
                id="close-theme-selector-btn"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-[#d9cbb2] hover:text-[#fff5e1] hover:bg-[#c5a059]/20 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Themes Grid */}
            <div className="mt-3 space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              {themeOptions.map((opt) => {
                const isSelected = isAuto ? opt.id === 'auto' : opt.id === activePhaseId;
                return (
                  <motion.button
                    key={opt.id}
                    id={`theme-option-${opt.id}`}
                    whileHover={{ scale: 1.015, x: 2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => {
                      onSelectPhase(opt.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl text-left transition-all cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? 'bg-[#c5a059]/25 border border-[#ffd977]/60 shadow-[0_0_15px_rgba(223,190,115,0.25)]'
                        : 'bg-black/25 hover:bg-[#c5a059]/15 border border-[#c5a059]/20 hover:border-[#c5a059]/40'
                    }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      {/* Swatch Pill */}
                      <div
                        className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center border border-white/20 shadow-md"
                        style={{ background: opt.swatch }}
                      >
                        {opt.icon}
                      </div>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline space-x-2">
                          <span className="font-serif text-sm font-semibold text-[#fff5e1] group-hover:text-[#ffd977] transition-colors truncate">
                            {opt.name}
                          </span>
                          <span className="font-devanagari text-xs text-[#ebd18e]/80">
                            {opt.hindiName}
                          </span>
                        </div>
                        <p className="font-devanagari text-[11px] text-[#dfc38a]/80 truncate mt-0.5 font-light">
                          {opt.desc}
                        </p>
                      </div>
                    </div>

                    {/* Active Checkmark */}
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-[#dfbe73] text-black flex items-center justify-center flex-shrink-0 ml-2 shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer Tip */}
            <div className="mt-3 pt-2.5 border-t border-[#c5a059]/20 text-center">
              <p className="font-serif text-[10px] text-[#d9cbb2]/60">
                Press <kbd className="px-1.5 py-0.5 rounded bg-black/40 border border-[#c5a059]/30 text-[#ebd18e] font-mono text-[9px]">T</kbd> anywhere to switch atmosphere
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
