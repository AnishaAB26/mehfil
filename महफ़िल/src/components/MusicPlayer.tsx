import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Volume2,
  VolumeX,
  ListMusic,
  ExternalLink,
  AlertCircle,
  Loader2,
  Sparkles,
  Disc,
} from 'lucide-react';
import { Track, PlaybackStatus } from '../types';

interface MusicPlayerProps {
  currentTrack: Track;
  status: PlaybackStatus;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onToggleShuffle: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onOpenTracklist: () => void;
  errorMessage: string | null;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentTrack,
  status,
  currentTime,
  duration,
  volume,
  isMuted,
  isShuffle,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onToggleShuffle,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onOpenTracklist,
  errorMessage,
}) => {
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);
  const [hoverProgressTime, setHoverProgressTime] = useState<number | null>(null);
  const [showCouplet, setShowCouplet] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const isPlaying = status === 'playing';
  const isBuffering = status === 'buffering';
  const isError = status === 'error';

  // Use actual duration if provided from YouTube player, fallback to track data
  const effectiveDuration = duration > 0 ? duration : currentTrack.durationSec;
  const progressPercent = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || effectiveDuration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(ratio * effectiveDuration);
  };

  const handleProgressBarMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || effectiveDuration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const moveX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, moveX / rect.width));
    setHoverProgressTime(ratio * effectiveDuration);
  };

  return (
    <motion.div
      id="mehfil-music-player-wrapper"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed bottom-2 inset-x-2.5 sm:bottom-3 sm:inset-x-5 md:bottom-3.5 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-lg lg:max-w-xl z-30 select-none"
    >
      {/* Poetic Couplet Floating Pill (When triggered manually) */}
      <AnimatePresence>
        {showCouplet && currentTrack.couplet && (
          <motion.div
            id="couplet-preview-bubble"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="mb-1.5 p-2 sm:p-2.5 rounded-xl mehfil-glass-subtle text-center border border-[#c5a059]/35 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/50 to-transparent" />
            <p className="font-calligraphy-devanagari text-xs sm:text-sm text-[#fff5e1] tracking-wide leading-relaxed artistic-couplet-glow">
              « {currentTrack.couplet} »
            </p>
            {currentTrack.coupletTranslation && (
              <p className="font-artistic-serif italic text-[11px] sm:text-xs text-[#ebd18e]/85 mt-0.5 gold-glow-subtle">
                — {currentTrack.coupletTranslation}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphism Player Container (Compact & Artwork-Friendly) */}
      <div
        id="mehfil-player-card"
        className="mehfil-glass rounded-2xl p-2 sm:p-2.5 md:p-3 shadow-2xl relative overflow-hidden flex flex-col space-y-1 sm:space-y-1.5"
      >
        {/* Subtle Decorative Golden Border Shine */}
        <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/40 to-transparent pointer-events-none" />

        {/* TIER 1: Song Information (Prominent, Compact, Never Clipped) */}
        <div className="flex items-center justify-between gap-2.5 pb-1 sm:pb-1.5 border-b border-[#c5a059]/15">
          {/* Spinning Vinyl Album Artwork */}
          <div
            id="player-album-art"
            className="relative w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 rounded-lg bg-gradient-to-br from-[#241a12] to-[#0d0907] border border-[#c5a059]/35 flex items-center justify-center shadow-md overflow-hidden group cursor-pointer"
            onClick={onOpenTracklist}
            title="View full playlist"
          >
            <Disc
              className={`w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#c5a059] transition-transform duration-1000 ${
                isPlaying ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '6s' }}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ListMusic className="w-3.5 h-3.5 text-[#f5ebd7]" />
            </div>
          </div>

          {/* Song Name & Details */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-1.5">
              <h3
                id="current-track-title"
                className="font-serif text-xs sm:text-sm font-semibold text-[#fff5e1] tracking-wide truncate gold-glow-subtle"
                title={currentTrack.title}
              >
                {currentTrack.title}
              </h3>
              {currentTrack.hindiTitle && (
                <span className="font-devanagari text-[11px] sm:text-xs text-[#ebd18e]/85 truncate">
                  ({currentTrack.hindiTitle})
                </span>
              )}
            </div>

            <div className="flex items-center space-x-1.5 text-[10px] sm:text-xs text-[#dfc38a] font-artistic-serif tracking-wide truncate">
              <span id="current-track-artist" className="truncate font-medium">
                {currentTrack.artist}
              </span>
              <span className="text-[#c5a059]/40">•</span>
              <span id="current-track-film" className="text-[#d9cbb2]/85 italic truncate">
                {currentTrack.filmOrAlbum}
              </span>
            </div>
          </div>

          {/* Quick Actions (Couplet & Playlist Drawer Buttons) */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 flex-shrink-0">
            {currentTrack.couplet && (
              <button
                id="toggle-couplet-btn"
                onClick={() => setShowCouplet(!showCouplet)}
                className={`p-1 sm:p-1.5 rounded-full transition-colors cursor-pointer ${
                  showCouplet
                    ? 'text-[#f5ebd7] bg-[#c5a059]/30 border border-[#c5a059]/50 shadow-sm'
                    : 'text-[#c5a059]/75 hover:text-[#f5ebd7] hover:bg-[#c5a059]/15'
                }`}
                title="Read poetic couplet (शेर)"
                aria-label="Poetic Couplet"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}

            <button
              id="open-playlist-btn"
              onClick={onOpenTracklist}
              className="p-1 sm:p-1.5 rounded-full text-[#d9cbb2] hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 transition-colors cursor-pointer"
              aria-label="Open Playlist"
              title="Open Playlist (17 Tracks)"
            >
              <ListMusic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>

        {/* TIER 2: Playback Controls & Volume Bar */}
        <div className="flex items-center justify-between px-0.5">
          {/* Left: Volume / Mute with Expandable Range Slider */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setShowVolumeSlider(true)}
            onMouseLeave={() => setShowVolumeSlider(false)}
          >
            <button
              id="volume-mute-btn"
              onClick={onToggleMute}
              className="p-1 sm:p-1.5 rounded-full text-[#d9cbb2] hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400/80" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            <AnimatePresence>
              {showVolumeSlider && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 56 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden flex items-center pr-1"
                >
                  <input
                    id="volume-range-slider"
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => onVolumeChange(Number(e.target.value))}
                    className="w-12 sm:w-14 h-1 bg-black/50 accent-[#c5a059] rounded-lg cursor-pointer appearance-none border border-[#c5a059]/20"
                    aria-label="Volume Slider"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: Playback Buttons Group */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Shuffle Button */}
            <button
              id="shuffle-toggle-btn"
              onClick={onToggleShuffle}
              className={`relative p-1.5 rounded-full transition-all active:scale-95 cursor-pointer ${
                isShuffle
                  ? 'text-[#f5ebd7] bg-[#c5a059]/25 border border-[#c5a059]/50 shadow-[0_0_10px_rgba(223,190,115,0.35)]'
                  : 'text-[#d9cbb2]/60 hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 border border-transparent'
              }`}
              aria-label={isShuffle ? 'Shuffle is ON' : 'Shuffle is OFF'}
              title={isShuffle ? 'Shuffle: ON (शफ़ल चालू है)' : 'Shuffle: OFF (शफ़ल बंद है)'}
            >
              <Shuffle className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isShuffle ? 'text-[#ebd18e]' : 'opacity-70'}`} />
              {isShuffle && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0.5 h-0.5 rounded-full bg-[#ebd18e] shadow-[0_0_3px_#ebd18e]" />
              )}
            </button>

            {/* Previous Track Button */}
            <button
              id="previous-track-btn"
              onClick={onPrevious}
              className="p-1 sm:p-1.5 rounded-full text-[#d9cbb2] hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 active:scale-95 transition-all cursor-pointer"
              aria-label="Previous Track"
              title="Previous Track"
            >
              <SkipBack className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current opacity-85" />
            </button>

            {/* Play/Pause Button */}
            <button
              id="play-pause-btn"
              onClick={isPlaying ? onPause : onPlay}
              disabled={isError}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 cursor-pointer ${
                isError
                  ? 'bg-neutral-800/60 text-neutral-500 border border-neutral-700/40 cursor-not-allowed'
                  : 'bg-gradient-to-b from-[#dfbe73] to-[#b38b39] text-[#140e08] hover:from-[#ecd18e] hover:to-[#c5a059] border border-[#f5ebd7]/40 shadow-[#c5a059]/20'
              }`}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isBuffering ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#140e08]" />
              ) : isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>

            {/* Next Track Button */}
            <button
              id="next-track-btn"
              onClick={onNext}
              className="p-1 sm:p-1.5 rounded-full text-[#d9cbb2] hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 active:scale-95 transition-all cursor-pointer"
              aria-label="Next Track"
              title="Next Track"
            >
              <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current opacity-85" />
            </button>
          </div>

          {/* Right: Raag badge */}
          {currentTrack.raag ? (
            <span
              id="track-raag-badge"
              className="text-[9px] sm:text-[10px] text-[#ecd18e] bg-[#c5a059]/15 border border-[#c5a059]/35 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-serif gold-glow-subtle flex-shrink-0"
            >
              {currentTrack.raag}
            </span>
          ) : (
            <div className="w-6" />
          )}
        </div>

        {/* TIER 3: Synced Scrubbable Progress Bar & Timestamps */}
        <div className="pt-0.5 flex items-center space-x-2">
          {/* Current Time */}
          <span
            id="current-time-display"
            className="font-cinzel text-[10px] sm:text-[11px] text-[#ebd18e]/90 w-7 sm:w-8 text-right tabular-nums tracking-wider"
          >
            {formatTime(currentTime)}
          </span>

          {/* Scrubbable Progress Bar */}
          <div
            id="audio-progress-bar-container"
            ref={progressBarRef}
            onClick={handleProgressBarClick}
            onMouseMove={handleProgressBarMouseMove}
            onMouseEnter={() => setIsHoveringProgress(true)}
            onMouseLeave={() => setIsHoveringProgress(false)}
            className="relative flex-1 h-1 sm:h-1.5 bg-black/50 rounded-full cursor-pointer overflow-hidden border border-[#c5a059]/25 group shadow-inner"
          >
            {/* Active Track Progress Fill */}
            <div
              id="audio-progress-fill"
              className="h-full bg-gradient-to-r from-[#997d44] via-[#dfbe73] to-[#fff1c7] transition-all duration-150 shadow-[0_0_6px_rgba(223,190,115,0.5)]"
              style={{ width: `${progressPercent}%` }}
            />

            {/* Hover preview marker */}
            {isHoveringProgress && hoverProgressTime !== null && effectiveDuration > 0 && (
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white/70 pointer-events-none"
                style={{ left: `${(hoverProgressTime / effectiveDuration) * 100}%` }}
              />
            )}
          </div>

          {/* Total Duration */}
          <span
            id="total-duration-display"
            className="font-cinzel text-[10px] sm:text-[11px] text-[#ebd18e]/90 w-7 sm:w-8 tabular-nums tracking-wider"
          >
            {formatTime(effectiveDuration)}
          </span>
        </div>

        {/* Error / Restricted Playback Banner */}
        <AnimatePresence>
          {isError && (
            <motion.div
              id="playback-error-banner"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-1.5 p-2 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-between text-[11px] text-red-200"
            >
              <div className="flex items-center space-x-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                <span className="font-artistic-serif">{errorMessage || 'Playback temporarily restricted on this device.'}</span>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${currentTrack.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1 text-[#ebd18e] hover:underline font-serif ml-2 flex-shrink-0"
              >
                <span>Listen on YT</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
