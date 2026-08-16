import React, { useEffect, useRef, useCallback } from 'react';
import { PlaybackStatus } from '../types';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubePlayerProps {
  youtubeId: string;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  onStatusChange: (status: PlaybackStatus) => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onTrackEnded: () => void;
  onError: (errMsg: string) => void;
  seekToTime: number | null;
  onSeekComplete: () => void;
}

export const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  youtubeId,
  isPlaying,
  volume,
  isMuted,
  onStatusChange,
  onTimeUpdate,
  onTrackEnded,
  onError,
  seekToTime,
  onSeekComplete,
}) => {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isApiLoadedRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const currentVideoIdRef = useRef<string>(youtubeId);
  const isUserPlayingRef = useRef<boolean>(isPlaying);

  isUserPlayingRef.current = isPlaying;

  // Initialize YouTube IFrame API
  useEffect(() => {
    const initPlayer = () => {
      if (!window.YT || !window.YT.Player || !containerRef.current) return;

      // Destroy old player if exists
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // ignore
        }
      }

      playerRef.current = new window.YT.Player('youtube-player-element', {
        height: '100%',
        width: '100%',
        videoId: youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          iv_load_policy: 3,
          origin: window.location.origin,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(volume);
            if (isMuted) {
              event.target.mute();
            } else {
              event.target.unMute();
            }
            if (isUserPlayingRef.current) {
              event.target.playVideo();
            }
          },
          onStateChange: (event: any) => {
            const state = event.data;
            if (state === window.YT.PlayerState.PLAYING) {
              onStatusChange('playing');
            } else if (state === window.YT.PlayerState.PAUSED) {
              onStatusChange('paused');
            } else if (state === window.YT.PlayerState.BUFFERING) {
              onStatusChange('buffering');
            } else if (state === window.YT.PlayerState.ENDED) {
              onStatusChange('ended');
              onTrackEnded();
            }
          },
          onError: (event: any) => {
            const msg = 'Playback unavailable here';
            onStatusChange('error');
            onError(msg);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      if (!window.onYouTubeIframeAPIReady) {
        window.onYouTubeIframeAPIReady = () => {
          isApiLoadedRef.current = true;
          initPlayer();
        };

        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
      } else {
        const checkInterval = setInterval(() => {
          if (window.YT && window.YT.Player) {
            clearInterval(checkInterval);
            initPlayer();
          }
        }, 100);
      }
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  // Handle Video ID change
  useEffect(() => {
    if (currentVideoIdRef.current !== youtubeId && playerRef.current && playerRef.current.loadVideoById) {
      currentVideoIdRef.current = youtubeId;
      try {
        if (isPlaying) {
          playerRef.current.loadVideoById(youtubeId);
        } else {
          playerRef.current.cueVideoById(youtubeId);
        }
      } catch (e) {
        console.error('Error loading video:', e);
      }
    }
  }, [youtubeId, isPlaying]);

  // Handle Play/Pause
  useEffect(() => {
    if (!playerRef.current || !playerRef.current.getPlayerState) return;

    try {
      const state = playerRef.current.getPlayerState();
      if (isPlaying) {
        if (state !== window.YT?.PlayerState?.PLAYING && state !== window.YT?.PlayerState?.BUFFERING) {
          playerRef.current.playVideo();
        }
      } else {
        if (state === window.YT?.PlayerState?.PLAYING || state === window.YT?.PlayerState?.BUFFERING) {
          playerRef.current.pauseVideo();
        }
      }
    } catch (e) {
      console.warn('Player control exception', e);
    }
  }, [isPlaying]);

  // Handle Volume & Mute
  useEffect(() => {
    if (!playerRef.current || !playerRef.current.setVolume) return;
    try {
      playerRef.current.setVolume(volume);
      if (isMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
      }
    } catch (e) {
      // ignore
    }
  }, [volume, isMuted]);

  // Handle Seek
  useEffect(() => {
    if (seekToTime !== null && playerRef.current && playerRef.current.seekTo) {
      try {
        playerRef.current.seekTo(seekToTime, true);
        onSeekComplete();
      } catch (e) {
        // ignore
      }
    }
  }, [seekToTime, onSeekComplete]);

  // Polling for accurate playback progress
  useEffect(() => {
    const updateTime = () => {
      if (playerRef.current && playerRef.current.getCurrentTime && playerRef.current.getDuration) {
        try {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          onTimeUpdate(cur, dur);
        } catch (e) {
          // ignore
        }
      }
    };

    timerRef.current = window.setInterval(updateTime, 400);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [onTimeUpdate]);

  return (
    <div
      ref={containerRef}
      className="fixed pointer-events-none -bottom-[9999px] -left-[9999px] w-1 h-1 opacity-0 overflow-hidden"
      aria-hidden="true"
    >
      <div id="youtube-player-element" />
    </div>
  );
};
