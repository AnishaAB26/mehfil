import React, { useEffect, useRef } from 'react';
import { TimePhaseId } from '../utils/timeShift';

interface DepthParticle {
  x: number;
  y: number;
  z: number; // 0.12 (deep background) to 1.0 (foreground)
  size: number;
  speedY: number;
  speedX: number;
  phase: number;
  phaseSpeed: number;
  turbulence: number;
  baseAlpha: number;
  currentAlpha: number;
  lightCatchFactor: number;
  hueType: 'gold' | 'white' | 'champagne' | 'rose' | 'amber';
}

interface AtmosphericParticlesProps {
  phaseId?: TimePhaseId;
}

/**
 * AtmosphericParticles Canvas Layer
 *
 * Sits directly between the hero artwork and overlay UI.
 * Features:
 * - Extremely slow-moving, tiny white and gold dust motes.
 * - Multi-depth z-distribution creating a volumetric light scatter effect.
 * - Organic illumination response to haveli chandeliers, diyas, and light rays.
 * - Dynamic color temperature shift matching real-world time of day.
 * - Hardware-accelerated 2D canvas with DPR scaling, 60fps frame pacing,
 *   and full prefers-reduced-motion safety.
 */
export const AtmosphericParticles: React.FC<AtmosphericParticlesProps> = ({ phaseId = 'twilight' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseIdRef = useRef<TimePhaseId>(phaseId);

  useEffect(() => {
    phaseIdRef.current = phaseId;
  }, [phaseId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = mediaQuery.matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const updateDimensions = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    // Particle count scaled gracefully for mobile and desktop
    const particleCount = Math.max(30, Math.min(60, Math.floor(width / 28)));

    const particles: DepthParticle[] = Array.from({ length: particleCount }, (_, index) => {
      const z = Math.random() * 0.88 + 0.12;
      const size = (z * 1.1 + Math.random() * 0.5) * 0.85; // 0.35px (deep) to 1.8px (near)

      const randType = Math.random();
      const hueType: 'gold' | 'white' | 'champagne' | 'rose' | 'amber' =
        randType < 0.4 ? 'gold' : randType < 0.7 ? 'white' : randType < 0.85 ? 'champagne' : randType < 0.95 ? 'amber' : 'rose';

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size,
        // Extremely slow vertical thermal drift (30-60s full screen cycle)
        speedY: -(0.04 + z * 0.12) * (Math.random() * 0.4 + 0.8),
        speedX: (Math.random() - 0.5) * 0.06 * z,
        phase: (index * Math.PI * 2) / particleCount + Math.random(),
        phaseSpeed: (Math.random() * 0.005 + 0.002) * (1.1 - z * 0.25),
        turbulence: Math.random() * 0.28 + 0.12,
        baseAlpha: (0.1 + z * 0.16) * (Math.random() * 0.3 + 0.85),
        currentAlpha: 0.1,
        lightCatchFactor: Math.random() * 0.35 + 0.85,
        hueType,
      };
    });

    // Handle Reduced Motion
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.hueType === 'white'
          ? `rgba(255, 255, 255, ${p.baseAlpha * 0.4})`
          : `rgba(240, 205, 120, ${p.baseAlpha * 0.45})`;
        ctx.fill();
      });
      return () => {
        window.removeEventListener('resize', updateDimensions);
      };
    }

    const startTime = performance.now();
    let lastTime = startTime;

    const render = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      ctx.clearRect(0, 0, width, height);

      const currentPhase = phaseIdRef.current;
      const isSunset = currentPhase === 'sunset';
      const isTwilightOrMidnight = currentPhase === 'twilight' || currentPhase === 'midnight';
      const isDawn = currentPhase === 'dawn';

      // Light keyframe oscillation cycles for organic illumination reaction
      // 1. Chandeliers (8.5s, 11.2s, 9.8s)
      const ch1Intensity = 0.72 + 0.16 * Math.sin((elapsed * 2 * Math.PI) / 8.5) + 0.05 * Math.sin(elapsed * 2.1);
      const ch2Intensity = 0.65 + 0.18 * Math.sin((elapsed * 2 * Math.PI) / 11.2) + 0.04 * Math.cos(elapsed * 1.8);
      const ch3Intensity = 0.68 + 0.15 * Math.sin((elapsed * 2 * Math.PI) / 9.8) + 0.04 * Math.sin(elapsed * 2.3);

      // 2. Diyas (4.2s, 5.6s, 6.3s)
      const diya1Intensity = 0.6 + 0.22 * Math.sin((elapsed * 2 * Math.PI) / 4.2) + 0.08 * Math.sin(elapsed * 3.7);
      const diya2Intensity = 0.65 + 0.23 * Math.sin((elapsed * 2 * Math.PI) / 5.6) + 0.06 * Math.cos(elapsed * 2.9);
      const diya3Intensity = 0.58 + 0.24 * Math.sin((elapsed * 2 * Math.PI) / 6.3) + 0.07 * Math.sin(elapsed * 3.3);

      // 3. Volumetric Light Rays (24s and 29s)
      const ray1AngleOffset = Math.sin((elapsed * 2 * Math.PI) / 24) * 0.06;
      const ray2AngleOffset = Math.sin((elapsed * 2 * Math.PI) / 29) * -0.05;
      const ray1Intensity = 0.45 + 0.27 * Math.sin((elapsed * 2 * Math.PI) / 24);
      const ray2Intensity = 0.4 + 0.28 * Math.sin((elapsed * 2 * Math.PI) / 29);

      // Coordinates of light origins
      const lights = [
        { x: width * 0.5, y: height * 0.18, radius: width * 0.35, intensity: ch1Intensity, weight: 1.4 },
        { x: width * 0.24, y: height * 0.22, radius: width * 0.26, intensity: ch2Intensity, weight: 1.1 },
        { x: width * 0.76, y: height * 0.21, radius: width * 0.26, intensity: ch3Intensity, weight: 1.1 },
        { x: width * 0.16, y: height * 0.54, radius: width * 0.22, intensity: diya1Intensity, weight: 1.3 },
        { x: width * 0.48, y: height * 0.56, radius: width * 0.28, intensity: diya2Intensity, weight: 1.3 },
        { x: width * 0.82, y: height * 0.52, radius: width * 0.22, intensity: diya3Intensity, weight: 1.3 },
      ];

      particles.forEach((p) => {
        // Subtle Brownian thermal motion
        p.phase += p.phaseSpeed;
        p.y += p.speedY * dt * 60;
        p.x += (Math.sin(p.phase) * p.turbulence + p.speedX) * dt * 60;

        // Wrap around viewport edges
        if (p.y < -15) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;

        // Point light calculation
        let illumination = 0;
        for (let i = 0; i < lights.length; i++) {
          const l = lights[i];
          const dx = p.x - l.x;
          const dy = p.y - l.y;
          const distSq = dx * dx + dy * dy;
          const maxDistSq = l.radius * l.radius;
          if (distSq < maxDistSq) {
            const falloff = 1 - Math.sqrt(distSq) / l.radius;
            illumination += falloff * falloff * l.intensity * l.weight;
          }
        }

        // Ray 1 illumination (top-left arch beam)
        const beam1Slope = Math.tan(0.68 + ray1AngleOffset);
        const beam1Dist = Math.abs(p.y - beam1Slope * p.x) / Math.sqrt(1 + beam1Slope * beam1Slope);
        if (beam1Dist < width * 0.22 && p.y < height * 0.85) {
          const beam1Falloff = (1 - beam1Dist / (width * 0.22)) * ray1Intensity;
          illumination += beam1Falloff * (isSunset ? 1.0 : 0.85);
        }

        // Ray 2 illumination (top-right arch beam)
        const beam2Slope = Math.tan(-0.62 + ray2AngleOffset);
        const beam2Dist = Math.abs(p.y - beam2Slope * (p.x - width)) / Math.sqrt(1 + beam2Slope * beam2Slope);
        if (beam2Dist < width * 0.2 && p.y < height * 0.8) {
          const beam2Falloff = (1 - beam2Dist / (width * 0.2)) * ray2Intensity;
          illumination += beam2Falloff * (isSunset ? 0.9 : 0.75);
        }

        // Depth & Volumetric glow response
        const lightResponse = Math.min(2.5, 0.35 + illumination * p.lightCatchFactor);
        const targetAlpha = Math.min(0.65, p.baseAlpha * lightResponse);
        p.currentAlpha += (targetAlpha - p.currentAlpha) * 0.08;

        const alpha = Math.max(0.02, p.currentAlpha);
        const drawRadius = p.size * (1 + (illumination > 0.8 ? 0.2 : 0));

        ctx.beginPath();
        ctx.arc(p.x, p.y, drawRadius, 0, Math.PI * 2);

        // Dynamic color selection based on time phase
        if (isSunset) {
          // Warm fiery sunset gold & saffron tones
          if (p.hueType === 'white' || p.hueType === 'champagne') {
            ctx.fillStyle = `rgba(255, 235, 195, ${alpha * 0.9})`;
            ctx.shadowBlur = p.z > 0.5 ? 5 * p.z : 2;
            ctx.shadowColor = `rgba(255, 175, 60, ${alpha * 0.8})`;
          } else {
            ctx.fillStyle = `rgba(255, 185, 75, ${alpha})`;
            ctx.shadowBlur = p.z > 0.5 ? 6 * p.z : 3;
            ctx.shadowColor = `rgba(235, 120, 30, ${alpha * 0.85})`;
          }
        } else if (isTwilightOrMidnight) {
          // Starlight diamond whites, pale moonlit tones & golden candle sparks
          if (p.hueType === 'white') {
            ctx.fillStyle = `rgba(240, 245, 255, ${alpha * 0.95})`;
            ctx.shadowBlur = p.z > 0.5 ? 6 * p.z : 2;
            ctx.shadowColor = `rgba(180, 210, 255, ${alpha * 0.75})`;
          } else if (p.hueType === 'champagne') {
            ctx.fillStyle = `rgba(255, 245, 220, ${alpha * 0.85})`;
            ctx.shadowBlur = p.z > 0.5 ? 4 * p.z : 2;
            ctx.shadowColor = `rgba(240, 210, 130, ${alpha * 0.6})`;
          } else {
            // Antique gold
            ctx.fillStyle = `rgba(255, 215, 120, ${alpha * 0.9})`;
            ctx.shadowBlur = p.z > 0.5 ? 6 * p.z : 3;
            ctx.shadowColor = `rgba(215, 155, 45, ${alpha * 0.7})`;
          }
        } else if (isDawn) {
          // Soft rose gold and pale misty amber
          if (p.hueType === 'white' || p.hueType === 'rose') {
            ctx.fillStyle = `rgba(255, 240, 245, ${alpha * 0.9})`;
            ctx.shadowBlur = p.z > 0.5 ? 4 * p.z : 2;
            ctx.shadowColor = `rgba(255, 190, 205, ${alpha * 0.65})`;
          } else {
            ctx.fillStyle = `rgba(250, 220, 180, ${alpha * 0.85})`;
            ctx.shadowBlur = p.z > 0.5 ? 4 * p.z : 2;
            ctx.shadowColor = `rgba(230, 170, 110, ${alpha * 0.55})`;
          }
        } else {
          // Daylight: Bright sand gold and crystal white
          if (p.hueType === 'white') {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
            ctx.shadowBlur = p.z > 0.5 ? 4 * p.z : 2;
            ctx.shadowColor = `rgba(255, 245, 220, ${alpha * 0.7})`;
          } else {
            ctx.fillStyle = `rgba(240, 205, 130, ${alpha * 0.85})`;
            ctx.shadowBlur = p.z > 0.5 ? 4 * p.z : 2;
            ctx.shadowColor = `rgba(215, 160, 50, ${alpha * 0.6})`;
          }
        }

        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="atmospheric-dust-canvas"
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 opacity-90 mix-blend-screen"
      style={{ willChange: 'transform' }}
    />
  );
};
