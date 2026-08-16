export interface Track {
  id: number;
  title: string;
  artist: string;
  hindiTitle?: string;
  hindiArtist?: string;
  filmOrAlbum: string;
  album?: string;
  artwork?: string;
  year: string;
  composer?: string;
  lyricist?: string;
  raag?: string;
  youtubeId: string;
  youtubeVideoId: string;
  durationSec: number;
  formattedDuration: string;
  couplet?: string; // Poetic sher/line
  coupletTranslation?: string;
  thumbnailUrl?: string;
}

export type PlaybackStatus = 'unstarted' | 'buffering' | 'playing' | 'paused' | 'ended' | 'error';

export interface PlayerState {
  currentTrackIndex: number;
  status: PlaybackStatus;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isLooping: boolean;
  errorMessage: string | null;
}
