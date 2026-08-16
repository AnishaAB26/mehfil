export type TimePhaseId = 'sunset' | 'midnight' | 'day' | 'twilight' | 'dawn';

export interface TimePhaseConfig {
  id: TimePhaseId;
  hindiName: string;
  name: string;
  subtext: string;
  swatchGradient: string;
  iconType: 'sunset' | 'moon' | 'sun' | 'sparkles' | 'feather';
  startHour: number; // 24h
  endHour: number;
  // Palette settings for the Haveli scene
  artworkFilter: string;
  skyGradient: string;
  ambientTint: string;
  beamTint: string;
  chandGlowAlpha: number;
  diyaGlowAlpha: number;
  vignetteDarkness: string;
  particlePalette: 'dawn' | 'day' | 'sunset' | 'twilight' | 'midnight';
  accentGold: string;
  badgeTone: string;
}

export const TIME_PHASES: Record<TimePhaseId, TimePhaseConfig> = {
  sunset: {
    id: 'sunset',
    hindiName: 'गोधूलि',
    name: 'Sunset Glow',
    subtext: 'डूबता सूरज, केसरिया आसमाँ और सुनहरी शाम',
    swatchGradient: 'linear-gradient(135deg, #e65c00 0%, #f9d423 100%)',
    iconType: 'sunset',
    startHour: 16.5,
    endHour: 19.5,
    artworkFilter: 'brightness(0.96) saturate(1.35) sepia(0.22) hue-rotate(-10deg) contrast(1.08)',
    skyGradient: 'linear-gradient(180deg, rgba(185, 48, 22, 0.45) 0%, rgba(235, 110, 35, 0.3) 35%, rgba(255, 185, 70, 0.18) 70%, transparent 100%)',
    ambientTint: 'rgba(215, 78, 25, 0.25)',
    beamTint: 'rgba(255, 165, 55, 0.22)',
    chandGlowAlpha: 0.26,
    diyaGlowAlpha: 0.28,
    vignetteDarkness: 'rgba(28, 10, 6, 0.75)',
    particlePalette: 'sunset',
    accentGold: '#ffb259',
    badgeTone: 'from-orange-950/40 to-amber-900/40 text-orange-200 border-orange-400/30',
  },
  midnight: {
    id: 'midnight',
    hindiName: 'माहताब',
    name: 'Midnight Moonlit',
    subtext: 'चांदनी रात, सुरमई निशा और जगमगाते दीये',
    swatchGradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    iconType: 'moon',
    startHour: 22.5,
    endHour: 4,
    artworkFilter: 'brightness(0.74) saturate(1.05) hue-rotate(22deg) contrast(1.18)',
    skyGradient: 'linear-gradient(180deg, rgba(6, 10, 36, 0.75) 0%, rgba(14, 18, 58, 0.52) 45%, rgba(130, 80, 25, 0.1) 85%, transparent 100%)',
    ambientTint: 'rgba(9, 14, 46, 0.52)',
    beamTint: 'rgba(160, 185, 255, 0.08)',
    chandGlowAlpha: 0.32,
    diyaGlowAlpha: 0.38,
    vignetteDarkness: 'rgba(4, 5, 16, 0.9)',
    particlePalette: 'midnight',
    accentGold: '#ebd18e',
    badgeTone: 'from-slate-950/60 to-indigo-950/50 text-sky-200 border-sky-400/25',
  },
  day: {
    id: 'day',
    hindiName: 'सुनहरी धूप',
    name: 'Golden Hour',
    subtext: 'धूप, झरोखों से छनती किरणें और शाही शान',
    swatchGradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
    iconType: 'sun',
    startHour: 7,
    endHour: 16.5,
    artworkFilter: 'brightness(1.04) saturate(1.16) sepia(0.12) contrast(1.04)',
    skyGradient: 'linear-gradient(180deg, rgba(230, 180, 85, 0.22) 0%, rgba(200, 140, 55, 0.11) 50%, transparent 100%)',
    ambientTint: 'rgba(245, 195, 95, 0.12)',
    beamTint: 'rgba(255, 225, 140, 0.18)',
    chandGlowAlpha: 0.16,
    diyaGlowAlpha: 0.15,
    vignetteDarkness: 'rgba(15, 10, 5, 0.65)',
    particlePalette: 'day',
    accentGold: '#ebd18e',
    badgeTone: 'from-amber-900/30 to-yellow-900/30 text-amber-200 border-amber-400/25',
  },
  twilight: {
    id: 'twilight',
    hindiName: 'नीलमणि शाम',
    name: 'Twilight Indigo',
    subtext: 'शफ़क़-ए-शाम और झिलमिलाते झाड़-फानूस',
    swatchGradient: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
    iconType: 'sparkles',
    startHour: 19.5,
    endHour: 22.5,
    artworkFilter: 'brightness(0.86) saturate(1.18) hue-rotate(14deg) contrast(1.10)',
    skyGradient: 'linear-gradient(180deg, rgba(14, 24, 68, 0.56) 0%, rgba(28, 40, 95, 0.35) 40%, rgba(185, 115, 48, 0.13) 80%, transparent 100%)',
    ambientTint: 'rgba(20, 34, 90, 0.36)',
    beamTint: 'rgba(185, 200, 255, 0.09)',
    chandGlowAlpha: 0.28,
    diyaGlowAlpha: 0.32,
    vignetteDarkness: 'rgba(6, 9, 24, 0.82)',
    particlePalette: 'twilight',
    accentGold: '#dfbe73',
    badgeTone: 'from-indigo-950/50 to-blue-900/40 text-indigo-200 border-indigo-400/30',
  },
  dawn: {
    id: 'dawn',
    hindiName: 'सुबह-ए-बनारस',
    name: 'Dawn Mist',
    subtext: 'प्रातःकाल की पहली किरण और गुलाबी कुहासा',
    swatchGradient: 'linear-gradient(135deg, #c33764 0%, #1d2671 100%)',
    iconType: 'feather',
    startHour: 4,
    endHour: 7,
    artworkFilter: 'brightness(0.96) saturate(1.06) hue-rotate(-5deg) contrast(1.03)',
    skyGradient: 'linear-gradient(180deg, rgba(95, 68, 115, 0.38) 0%, rgba(195, 128, 115, 0.2) 40%, rgba(248, 198, 145, 0.11) 75%, transparent 100%)',
    ambientTint: 'rgba(105, 75, 125, 0.2)',
    beamTint: 'rgba(255, 215, 175, 0.13)',
    chandGlowAlpha: 0.18,
    diyaGlowAlpha: 0.18,
    vignetteDarkness: 'rgba(12, 10, 20, 0.7)',
    particlePalette: 'dawn',
    accentGold: '#f0d2aa',
    badgeTone: 'from-purple-900/30 to-amber-900/30 text-rose-200 border-rose-400/25',
  },
};


/**
 * Calculates current real-world TimePhaseId based on local date
 */
export function getCurrentTimePhaseId(date: Date = new Date()): TimePhaseId {
  const hours = date.getHours() + date.getMinutes() / 60;

  if (hours >= 4 && hours < 7) {
    return 'dawn';
  } else if (hours >= 7 && hours < 16.5) {
    return 'day';
  } else if (hours >= 16.5 && hours < 19.5) {
    return 'sunset';
  } else if (hours >= 19.5 && hours < 22.5) {
    return 'twilight';
  } else {
    return 'midnight';
  }
}

export function formatTimeOfDay(date: Date = new Date()): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}
