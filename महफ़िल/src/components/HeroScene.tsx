import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AtmosphericParticles } from './AtmosphericParticles';
import { LightOverlays } from './LightOverlays';
import { TimePhaseConfig, TimePhaseId } from '../utils/timeShift';

// Theme-specific artworks with classical Kathak dancers and palace musicians (Desktop & Mobile)
import sunsetDesktopImg from '../assets/images/mehfil_sunset_dancer_desktop_1786785007185.jpg';
import sunsetMobileImg from '../assets/images/sunset_mobile_dancer_1786785023071.jpg';

import midnightDesktopImg from '../assets/images/mehfil_midnight_dancer_1786784750577.jpg';
import midnightMobileImg from '../assets/images/midnight_mobile_dancer_1786785036264.jpg';

import goldenHourDesktopImg from '../assets/images/mehfil_golden_dancer_1786784771056.jpg';
import goldenHourMobileImg from '../assets/images/golden_mobile_dancer_1786785051321.jpg';

import twilightDesktopImg from '../assets/images/mehfil_twilight_dancer_1786784785908.jpg';
import twilightMobileImg from '../assets/images/twilight_mobile_dancer_1786785066236.jpg';

import dawnMistDesktopImg from '../assets/images/mehfil_dawn_dancer_1786784799783.jpg';
import dawnMistMobileImg from '../assets/images/dawn_mobile_dancer_1786785079879.jpg';

interface HeroSceneProps {
  isPlaying: boolean;
  phaseConfig?: TimePhaseConfig;
}

const THEME_ARTWORKS: Record<TimePhaseId, { desktop: string; mobile: string; alt: string }> = {
  sunset: {
    desktop: sunsetDesktopImg,
    mobile: sunsetMobileImg,
    alt: 'महफ़िल — गोधूलि वेला, नृत्यांगना व संगीतकार (Sunset Glow Mehfil)',
  },
  midnight: {
    desktop: midnightDesktopImg,
    mobile: midnightMobileImg,
    alt: 'महफ़िल — माहताब, कथक नृत्यांगना व सुरमई चांदनी (Midnight Moonlit Mehfil)',
  },
  day: {
    desktop: goldenHourDesktopImg,
    mobile: goldenHourMobileImg,
    alt: 'महफ़िल — सुनहरी धूप, नृत्यांगना व शास्त्रीय साज (Golden Hour Mehfil)',
  },
  twilight: {
    desktop: twilightDesktopImg,
    mobile: twilightMobileImg,
    alt: 'महफ़िल — नीलमणि शाम, नृत्यांगना व झाड़-फानूस (Twilight Indigo Mehfil)',
  },
  dawn: {
    desktop: dawnMistDesktopImg,
    mobile: dawnMistMobileImg,
    alt: 'महफ़िल — सुबह-ए-बनारस, नृत्यांगना व भोर के राग (Dawn Mist Mehfil)',
  },
};

export const HeroScene: React.FC<HeroSceneProps> = ({ isPlaying, phaseConfig }) => {
  const currentPhaseId: TimePhaseId = phaseConfig?.id || 'sunset';
  const currentArtwork = THEME_ARTWORKS[currentPhaseId] || THEME_ARTWORKS.sunset;

  return (
    <div
      id="hero-scene-container"
      aria-label="महफ़िल — शाही हवेली"
      className="relative w-full h-full overflow-hidden select-none bg-[#080504]"
    >
      {/* 1. Theme-Specific Hero Artwork with Smooth Crossfade Transition */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentPhaseId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <picture className="w-full h-full block">
            {/* Mobile Portrait & Vertical Ratio Screens */}
            <source
              media="(max-aspect-ratio: 1/1)"
              srcSet={currentArtwork.mobile}
            />
            <source
              media="(max-width: 767px)"
              srcSet={currentArtwork.mobile}
            />
            {/* Desktop & Widescreen Screens */}
            <img
              id={`hero-artwork-${currentPhaseId}`}
              src={currentArtwork.desktop}
              alt={currentArtwork.alt}
              referrerPolicy="no-referrer"
              style={{
                filter: phaseConfig?.artworkFilter || 'brightness(0.92) contrast(1.05)',
              }}
              className={`w-full h-full object-cover object-center transition-[filter,transform] duration-[1000ms,12000ms] ease-out will-change-transform ${
                isPlaying ? 'scale-105' : 'scale-100'
              }`}
            />
          </picture>
        </motion.div>
      </AnimatePresence>

      {/* 2. Real-World Time Ambient Color Grading Wash */}
      {phaseConfig && (
        <div
          id="time-ambient-grade"
          className="absolute inset-0 pointer-events-none transition-colors duration-1000 mix-blend-soft-light"
          style={{
            backgroundColor: phaseConfig.ambientTint,
          }}
        />
      )}

      {/* 3. Archway & Jharokha Sky Color Gradient Wash */}
      {phaseConfig && (
        <div
          id="time-sky-wash"
          className="absolute inset-0 pointer-events-none transition-all duration-1000 mix-blend-overlay opacity-80"
          style={{
            background: phaseConfig.skyGradient,
          }}
        />
      )}

      {/* 4. Atmospheric Soft Mist / Haze */}
      <div
        id="atmospheric-haze"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-transparent to-black/25 opacity-55 animate-haze"
      />

      {/* 5. Cinematic Subtle Light Overlays (Chandeliers, Diyas, Moving Rays, Light Leak, Marble Reflection) */}
      <LightOverlays phaseConfig={phaseConfig} />

      {/* 6. Atmospheric Dust Particles (Motes illuminated in light rays with phase palette) */}
      <AtmosphericParticles phaseId={phaseConfig?.id} />

      {/* 7. Deep Cinematic Vignette (Adjusts with time of day) */}
      <div
        id="cinematic-vignette"
        className="absolute inset-0 pointer-events-none bg-radial from-transparent via-black/15 to-black/75 z-10 transition-colors duration-1000"
        style={{
          boxShadow: phaseConfig ? `inset 0 0 140px ${phaseConfig.vignetteDarkness}` : undefined,
        }}
      />

      {/* 8. Bottom Shadow Gradient for the interactive music player - Subtle & Compact */}
      <div
        id="bottom-gradient-vignette"
        className="absolute bottom-0 inset-x-0 h-28 sm:h-32 md:h-36 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none z-10"
      />
    </div>
  );
};
