import React from 'react';
import { TimePhaseConfig } from '../utils/timeShift';

interface LightOverlaysProps {
  phaseConfig?: TimePhaseConfig;
}

/**
 * Atmospheric Light Overlays for the Mahfil Scene
 *
 * Implements subtle, cinematic, organic lighting layers:
 * 1. Chandelier Light Flicker (asynchronous warm golden glows)
 * 2. Diya / Candle Glow (localized warm fluctuations)
 * 3. Moving Light Beams (translucent golden rays through haveli arches, adapting to time of day)
 * 4. Soft Light Leak (cinematic lens atmosphere)
 * 5. Architectural Light Reflection (marble floor glint and warmth)
 */
export const LightOverlays: React.FC<LightOverlaysProps> = ({ phaseConfig }) => {
  const isTwilightOrMidnight = phaseConfig?.id === 'twilight' || phaseConfig?.id === 'midnight';
  const isSunset = phaseConfig?.id === 'sunset';
  const isDawn = phaseConfig?.id === 'dawn';

  // Dynamic beam gradient based on time of day
  const beam1Gradient = isSunset
    ? 'linear-gradient(125deg, rgba(255, 175, 75, 0.16) 0%, rgba(235, 125, 45, 0.08) 35%, rgba(190, 80, 20, 0.02) 65%, transparent 80%)'
    : isTwilightOrMidnight
    ? 'linear-gradient(125deg, rgba(190, 205, 255, 0.08) 0%, rgba(220, 180, 95, 0.05) 35%, transparent 80%)'
    : isDawn
    ? 'linear-gradient(125deg, rgba(255, 210, 180, 0.11) 0%, rgba(215, 160, 130, 0.05) 35%, transparent 80%)'
    : 'linear-gradient(125deg, rgba(245, 195, 110, 0.10) 0%, rgba(220, 160, 70, 0.045) 35%, rgba(180, 110, 30, 0.01) 65%, transparent 80%)';

  const beam2Gradient = isSunset
    ? 'linear-gradient(220deg, rgba(255, 185, 90, 0.14) 0%, rgba(230, 135, 50, 0.06) 40%, transparent 75%)'
    : isTwilightOrMidnight
    ? 'linear-gradient(220deg, rgba(180, 200, 255, 0.07) 0%, rgba(240, 190, 100, 0.04) 40%, transparent 75%)'
    : 'linear-gradient(220deg, rgba(250, 205, 120, 0.09) 0%, rgba(225, 165, 75, 0.04) 40%, transparent 75%)';

  const chandGlowMultiplier = phaseConfig?.chandGlowAlpha ? phaseConfig.chandGlowAlpha / 0.22 : 1;
  const diyaGlowMultiplier = phaseConfig?.diyaGlowAlpha ? phaseConfig.diyaGlowAlpha / 0.24 : 1;

  return (
    <div
      id="atmospheric-light-overlays"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none transition-opacity duration-1000"
      aria-hidden="true"
    >
      {/* ============================================================ */}
      {/* 1. ARCHITECTURAL LIGHT BEAMS (Through upper arches / jharokhas) */}
      {/* ============================================================ */}
      <div
        id="light-beam-1"
        className="absolute -top-[10%] left-[5%] w-[65%] h-[90%] pointer-events-none opacity-45 mix-blend-screen animate-light-rays-1 origin-top-left transition-all duration-1000"
        style={{
          background: beam1Gradient,
          filter: 'blur(32px)',
        }}
      />
      <div
        id="light-beam-2"
        className="absolute -top-[15%] right-[0%] w-[55%] h-[85%] pointer-events-none opacity-40 mix-blend-screen animate-light-rays-2 origin-top-right transition-all duration-1000"
        style={{
          background: beam2Gradient,
          filter: 'blur(28px)',
        }}
      />

      {/* ============================================================ */}
      {/* 2. CHANDELIER LIGHT FLICKER (Warm golden glows around chandeliers) */}
      {/* ============================================================ */}
      {/* Main Center-Top Chandelier */}
      <div
        id="chandelier-glow-center"
        className="absolute top-[8%] left-[50%] -translate-x-1/2 w-[340px] h-[340px] md:w-[480px] md:h-[480px] rounded-full pointer-events-none mix-blend-screen animate-chandelier-1 transition-all duration-1000"
        style={{
          opacity: chandGlowMultiplier,
          background: isSunset
            ? 'radial-gradient(circle, rgba(255, 205, 90, 0.28) 0%, rgba(240, 150, 45, 0.15) 35%, rgba(200, 95, 20, 0.05) 60%, transparent 75%)'
            : isTwilightOrMidnight
            ? 'radial-gradient(circle, rgba(255, 220, 130, 0.26) 0%, rgba(235, 175, 75, 0.14) 35%, rgba(195, 120, 30, 0.05) 60%, transparent 75%)'
            : 'radial-gradient(circle, rgba(255, 210, 120, 0.22) 0%, rgba(230, 165, 60, 0.12) 35%, rgba(190, 110, 25, 0.04) 60%, transparent 75%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Left Chandelier / Sconce Glow */}
      <div
        id="chandelier-glow-left"
        className="absolute top-[14%] left-[18%] md:left-[24%] w-[220px] h-[220px] md:w-[320px] md:h-[320px] rounded-full pointer-events-none mix-blend-screen animate-chandelier-2 transition-all duration-1000"
        style={{
          opacity: chandGlowMultiplier,
          background:
            'radial-gradient(circle, rgba(250, 195, 100, 0.2) 0%, rgba(220, 150, 50, 0.09) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Right Chandelier / Sconce Glow */}
      <div
        id="chandelier-glow-right"
        className="absolute top-[13%] right-[18%] md:right-[24%] w-[220px] h-[220px] md:w-[320px] md:h-[320px] rounded-full pointer-events-none mix-blend-screen animate-chandelier-3 transition-all duration-1000"
        style={{
          opacity: chandGlowMultiplier,
          background:
            'radial-gradient(circle, rgba(250, 195, 100, 0.2) 0%, rgba(220, 150, 50, 0.09) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* ============================================================ */}
      {/* 3. DIYA / CANDLE GLOW (Localized gentle fluctuations) */}
      {/* ============================================================ */}
      {/* Diya 1 - Left Alcove / Floor Lamp */}
      <div
        id="diya-glow-1"
        className="absolute top-[48%] left-[10%] md:left-[16%] w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-full pointer-events-none mix-blend-screen animate-diya-1 transition-all duration-1000"
        style={{
          opacity: diyaGlowMultiplier,
          background:
            'radial-gradient(circle, rgba(255, 185, 80, 0.28) 0%, rgba(225, 130, 40, 0.12) 40%, transparent 70%)',
          filter: 'blur(16px)',
        }}
      />

      {/* Diya 2 - Center Seating / Takht Candle Glow */}
      <div
        id="diya-glow-2"
        className="absolute top-[52%] left-[48%] -translate-x-1/2 w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full pointer-events-none mix-blend-screen animate-diya-2 transition-all duration-1000"
        style={{
          opacity: diyaGlowMultiplier,
          background:
            'radial-gradient(circle, rgba(255, 195, 95, 0.25) 0%, rgba(230, 140, 45, 0.11) 45%, transparent 75%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Diya 3 - Right Sconce / Candle Stand */}
      <div
        id="diya-glow-3"
        className="absolute top-[46%] right-[12%] md:right-[18%] w-[170px] h-[170px] md:w-[240px] md:h-[240px] rounded-full pointer-events-none mix-blend-screen animate-diya-3 transition-all duration-1000"
        style={{
          opacity: diyaGlowMultiplier,
          background:
            'radial-gradient(circle, rgba(255, 185, 80, 0.26) 0%, rgba(225, 130, 40, 0.11) 40%, transparent 70%)',
          filter: 'blur(16px)',
        }}
      />

      {/* ============================================================ */}
      {/* 4. SOFT CINEMATIC LIGHT LEAK (Slow atmosphere drift) */}
      {/* ============================================================ */}
      <div
        id="cinematic-light-leak"
        className="absolute -top-[20%] -left-[15%] w-[80vw] h-[70vh] rounded-full pointer-events-none mix-blend-soft-light opacity-40 animate-light-leak transition-all duration-1000"
        style={{
          background: isSunset
            ? 'radial-gradient(ellipse at center, rgba(255, 170, 70, 0.28) 0%, rgba(225, 110, 35, 0.12) 50%, transparent 75%)'
            : isTwilightOrMidnight
            ? 'radial-gradient(ellipse at center, rgba(160, 185, 255, 0.18) 0%, rgba(200, 150, 70, 0.06) 50%, transparent 75%)'
            : 'radial-gradient(ellipse at center, rgba(250, 190, 95, 0.22) 0%, rgba(215, 135, 45, 0.08) 50%, transparent 75%)',
          filter: 'blur(48px)',
        }}
      />

      {/* ============================================================ */}
      {/* 5. ARCHITECTURAL LIGHT REFLECTION (Polished marble floor) */}
      {/* ============================================================ */}
      <div
        id="marble-floor-reflection"
        className="absolute bottom-[8%] inset-x-[10%] h-[28%] pointer-events-none mix-blend-screen opacity-50 animate-marble-reflection transition-all duration-1000"
        style={{
          background: isSunset
            ? 'radial-gradient(ellipse 65% 45% at 50% 90%, rgba(255, 160, 60, 0.18) 0%, rgba(205, 100, 30, 0.08) 45%, transparent 75%)'
            : isTwilightOrMidnight
            ? 'radial-gradient(ellipse 65% 45% at 50% 90%, rgba(215, 185, 110, 0.14) 0%, rgba(140, 120, 80, 0.04) 45%, transparent 75%)'
            : 'radial-gradient(ellipse 65% 45% at 50% 90%, rgba(235, 175, 80, 0.15) 0%, rgba(190, 120, 40, 0.06) 45%, transparent 75%)',
          filter: 'blur(28px)',
        }}
      />
    </div>
  );
};
