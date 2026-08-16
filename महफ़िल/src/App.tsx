/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { HeroScene } from './components/HeroScene';
import { DesktopHeader } from './components/DesktopHeader';
import { MobileHeader } from './components/MobileHeader';
import { ThemeSelector } from './components/ThemeSelector';
import { MusicPlayer } from './components/MusicPlayer';
import { TracklistDrawer } from './components/TracklistDrawer';
import { YouTubePlayer } from './components/YouTubePlayer';
import { useTimeShift } from './hooks/useTimeShift';
import { MEHFIL_PLAYLIST } from './data/playlist';
import { PlaybackStatus } from './types';
import { createShuffledIndices } from './utils/shuffle';

export default function App() {
  // Initialize with a randomized/shuffled sequence so it shuffles every session
  const [shuffleQueue, setShuffleQueue] = useState<number[]>(() =>
    createShuffledIndices(MEHFIL_PLAYLIST.length)
  );
  const [shufflePointer, setShufflePointer] = useState<number>(0);
  const [isShuffle, setIsShuffle] = useState<boolean>(true);

  // Current track index is determined by shuffle queue initially
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(() => {
    const initialQueue = createShuffledIndices(MEHFIL_PLAYLIST.length);
    return initialQueue[0] ?? 0;
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [status, setStatus] = useState<PlaybackStatus>('unstarted');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(() => MEHFIL_PLAYLIST[0].durationSec);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [seekToTime, setSeekToTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isTracklistOpen, setIsTracklistOpen] = useState<boolean>(false);

  // Real-world Time-of-Day dynamic lighting shift & manual aesthetic mood selection
  const {
    activePhaseId,
    config: timeConfig,
    isAuto,
    setTimePhaseManual,
  } = useTimeShift();

  const currentTrack = MEHFIL_PLAYLIST[currentTrackIndex] || MEHFIL_PLAYLIST[0];

  // Ref to hold current state for event handlers without stale closures
  const isShuffleRef = useRef(isShuffle);
  isShuffleRef.current = isShuffle;

  const shuffleQueueRef = useRef(shuffleQueue);
  shuffleQueueRef.current = shuffleQueue;

  const shufflePointerRef = useRef(shufflePointer);
  shufflePointerRef.current = shufflePointer;

  const currentTrackIndexRef = useRef(currentTrackIndex);
  currentTrackIndexRef.current = currentTrackIndex;

  // Play handler
  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    setErrorMessage(null);
  }, []);

  // Pause handler
  const handlePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Next Track handler (Respects shuffle mode)
  const handleNext = useCallback(() => {
    if (isShuffleRef.current) {
      let nextPointer = shufflePointerRef.current + 1;
      let newQueue = shuffleQueueRef.current;

      // If at end of current shuffle queue, generate a fresh randomized order
      if (nextPointer >= newQueue.length) {
        newQueue = createShuffledIndices(MEHFIL_PLAYLIST.length, currentTrackIndexRef.current);
        // Swap or ensure next track is different from the current one
        if (newQueue.length > 1 && newQueue[0] === currentTrackIndexRef.current) {
          const first = newQueue.shift()!;
          newQueue.push(first);
        }
        setShuffleQueue(newQueue);
        nextPointer = 0;
      }

      setShufflePointer(nextPointer);
      const nextTrackIdx = newQueue[nextPointer];
      setCurrentTrackIndex(nextTrackIdx);
      setCurrentTime(0);
      setDuration(MEHFIL_PLAYLIST[nextTrackIdx].durationSec);
      setErrorMessage(null);
      setIsPlaying(true);
    } else {
      // Linear sequential order
      const nextIndex = (currentTrackIndexRef.current + 1) % MEHFIL_PLAYLIST.length;
      setCurrentTrackIndex(nextIndex);
      setCurrentTime(0);
      setDuration(MEHFIL_PLAYLIST[nextIndex].durationSec);
      setErrorMessage(null);
      setIsPlaying(true);
    }
  }, []);

  // Previous Track handler (Respects shuffle history)
  const handlePrevious = useCallback(() => {
    // If more than 3 seconds in, restart track
    if (currentTime > 3) {
      setSeekToTime(0);
      return;
    }

    if (isShuffleRef.current) {
      const prevPointer =
        shufflePointerRef.current > 0
          ? shufflePointerRef.current - 1
          : shuffleQueueRef.current.length - 1;

      setShufflePointer(prevPointer);
      const prevTrackIdx = shuffleQueueRef.current[prevPointer];
      setCurrentTrackIndex(prevTrackIdx);
      setCurrentTime(0);
      setDuration(MEHFIL_PLAYLIST[prevTrackIdx].durationSec);
      setErrorMessage(null);
      setIsPlaying(true);
    } else {
      const prevIndex = (currentTrackIndexRef.current - 1 + MEHFIL_PLAYLIST.length) % MEHFIL_PLAYLIST.length;
      setCurrentTrackIndex(prevIndex);
      setCurrentTime(0);
      setDuration(MEHFIL_PLAYLIST[prevIndex].durationSec);
      setErrorMessage(null);
      setIsPlaying(true);
    }
  }, [currentTime]);

  // Toggle Shuffle mode
  const handleToggleShuffle = useCallback(() => {
    setIsShuffle((prev) => {
      const nextState = !prev;
      if (nextState) {
        // When enabling shuffle, create a fresh permutation starting with current track
        const newQueue = createShuffledIndices(MEHFIL_PLAYLIST.length, currentTrackIndexRef.current);
        setShuffleQueue(newQueue);
        setShufflePointer(0);
      }
      return nextState;
    });
  }, []);

  // Shuffle All action (used in drawer)
  const handleShufflePlayAll = useCallback(() => {
    const newQueue = createShuffledIndices(MEHFIL_PLAYLIST.length);
    setShuffleQueue(newQueue);
    setShufflePointer(0);
    setIsShuffle(true);
    const startIdx = newQueue[0];
    setCurrentTrackIndex(startIdx);
    setCurrentTime(0);
    setDuration(MEHFIL_PLAYLIST[startIdx].durationSec);
    setErrorMessage(null);
    setIsPlaying(true);
  }, []);

  // Select track from drawer
  const handleSelectTrack = useCallback((index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setDuration(MEHFIL_PLAYLIST[index].durationSec);
    setErrorMessage(null);
    setIsPlaying(true);

    if (isShuffleRef.current) {
      // Re-align shuffle queue with the selected track at the current pointer
      const newQueue = createShuffledIndices(MEHFIL_PLAYLIST.length, index);
      setShuffleQueue(newQueue);
      setShufflePointer(0);
    }
  }, []);

  // Time & Duration updates from YouTube Player
  const handleTimeUpdate = useCallback((cur: number, dur: number) => {
    setCurrentTime(cur);
    if (dur > 0) {
      setDuration(dur);
    }
  }, []);

  // Status updates from YouTube Player
  const handleStatusChange = useCallback((newStatus: PlaybackStatus) => {
    setStatus(newStatus);
    if (newStatus === 'playing') {
      setIsPlaying(true);
      setErrorMessage(null);
    } else if (newStatus === 'paused') {
      setIsPlaying(false);
    }
  }, []);

  // Track Ended -> automatically advance to next track (respects shuffle)
  const handleTrackEnded = useCallback(() => {
    handleNext();
  }, [handleNext]);

  // Error handler
  const handleError = useCallback((msg: string) => {
    setErrorMessage(msg);
    setIsPlaying(false);
    setStatus('error');
  }, []);

  // Seek handler
  const handleSeek = useCallback((time: number) => {
    setCurrentTime(time);
    setSeekToTime(time);
  }, []);

  // Keyboard Shortcuts (Space: Play/Pause, Arrows: Next/Prev, S: Shuffle, M: Mute)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        handleToggleShuffle();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setIsMuted((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrevious, handleToggleShuffle]);

  return (
    <main
      id="mehfil-root"
      className="relative w-screen h-[100dvh] max-h-[100dvh] overflow-hidden bg-black select-none"
    >
      {/* Full-Screen Haveli Hero Scene with Dynamic Light/Dark Shift based on real-world time */}
      <HeroScene isPlaying={isPlaying} phaseConfig={timeConfig} />

      {/* Desktop & Mobile Elegant Calligraphic Header with Active Theme Name */}
      <DesktopHeader currentConfig={timeConfig} />
      <MobileHeader currentConfig={timeConfig} />

      {/* Interactive Haveli Lighting & Aesthetic Mood Selector */}
      <ThemeSelector
        activePhaseId={activePhaseId}
        currentConfig={timeConfig}
        isAuto={isAuto}
        onSelectPhase={setTimePhaseManual}
      />

      {/* Embedded Real YouTube Playback Engine (Synchronized) */}
      <YouTubePlayer
        youtubeId={currentTrack.youtubeId}
        isPlaying={isPlaying}
        volume={volume}
        isMuted={isMuted}
        onStatusChange={handleStatusChange}
        onTimeUpdate={handleTimeUpdate}
        onTrackEnded={handleTrackEnded}
        onError={handleError}
        seekToTime={seekToTime}
        onSeekComplete={() => setSeekToTime(null)}
      />

      {/* Fixed Bottom Glassmorphism Music Player with Working Shuffle Controls */}
      <MusicPlayer
        currentTrack={currentTrack}
        status={status}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        onPlay={handlePlay}
        onPause={handlePause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onToggleShuffle={handleToggleShuffle}
        onSeek={handleSeek}
        onVolumeChange={setVolume}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onOpenTracklist={() => setIsTracklistOpen(true)}
        errorMessage={errorMessage}
      />

      {/* Royal Tracklist Drawer / Modal with Shuffle Play Action */}
      <TracklistDrawer
        isOpen={isTracklistOpen}
        onClose={() => setIsTracklistOpen(false)}
        playlist={MEHFIL_PLAYLIST}
        currentTrackIndex={currentTrackIndex}
        onSelectTrack={handleSelectTrack}
        isPlaying={isPlaying}
        isShuffle={isShuffle}
        onToggleShuffle={handleToggleShuffle}
        onShufflePlayAll={handleShufflePlayAll}
      />
    </main>
  );
}
