import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Music, Sparkles, Disc3, Shuffle } from 'lucide-react';
import { Track } from '../types';

interface TracklistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: Track[];
  currentTrackIndex: number;
  onSelectTrack: (index: number) => void;
  isPlaying: boolean;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  onShufflePlayAll: () => void;
}

export const TracklistDrawer: React.FC<TracklistDrawerProps> = ({
  isOpen,
  onClose,
  playlist,
  currentTrackIndex,
  onSelectTrack,
  isPlaying,
  isShuffle,
  onToggleShuffle,
  onShufflePlayAll,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="tracklist-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            id="tracklist-modal-content"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl max-h-[85vh] flex flex-col mehfil-glass rounded-2xl border border-[#c5a059]/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              id="tracklist-header"
              className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#c5a059]/20 flex items-center justify-between bg-black/40 relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/45 to-transparent pointer-events-none" />
              <div className="flex items-center space-x-3 min-w-0 pr-2">
                <Disc3 className="w-5 h-5 text-[#c5a059] flex-shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-rozha text-xl sm:text-2xl text-[#fff7e6] tracking-wide gold-glow-subtle truncate">
                    महफ़िल की सूची
                  </h2>
                  <p className="font-artistic-serif italic text-xs text-[#ebd18e]/85 tracking-wider truncate">
                    Classical Ghazals, Mujra & Semi-Classical Gems ({playlist.length} Tracks)
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0">
                {/* Quick Shuffle Play All Button */}
                <button
                  id="tracklist-shuffle-play-btn"
                  onClick={() => {
                    onShufflePlayAll();
                    onClose();
                  }}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-serif transition-all cursor-pointer ${
                    isShuffle
                      ? 'bg-[#c5a059]/25 text-[#fff7e6] border border-[#c5a059]/60 shadow-[0_0_10px_rgba(223,190,115,0.3)]'
                      : 'bg-white/[0.06] text-[#dfc38a] hover:text-[#fff7e6] hover:bg-[#c5a059]/20 border border-[#c5a059]/30'
                  }`}
                  title="Shuffle & Play all tracks"
                  aria-label="Shuffle & Play all tracks"
                >
                  <Shuffle className="w-3.5 h-3.5 text-[#ebd18e]" />
                  <span className="hidden xs:inline">शफ़ल चलाएँ</span>
                </button>

                {/* Close Button */}
                <button
                  id="close-tracklist-btn"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#d9cbb2] hover:text-[#f5ebd7] hover:bg-[#c5a059]/15 transition-colors"
                  aria-label="Close tracklist"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* List */}
            <div
              id="tracklist-scroll-area"
              className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 divide-y divide-[#c5a059]/10"
            >
              {playlist.map((track, index) => {
                const isCurrent = index === currentTrackIndex;

                return (
                  <div
                    key={track.id}
                    id={`track-item-${track.id}`}
                    onClick={() => {
                      onSelectTrack(index);
                      onClose();
                    }}
                    className={`group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                      isCurrent
                        ? 'bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#fff7e6] shadow-md shadow-[#c5a059]/10'
                        : 'hover:bg-white/[0.04] text-[#d9cbb2] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 min-w-0 pr-3">
                      {/* Track index / play status icon */}
                      <div className="w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center bg-black/30 border border-[#c5a059]/20">
                        {isCurrent && isPlaying ? (
                          <div className="flex items-end justify-center space-x-0.5 h-3">
                            <span className="w-0.5 h-full bg-[#c5a059] animate-pulse" />
                            <span className="w-0.5 h-2 bg-[#c5a059] animate-pulse delay-75" />
                            <span className="w-0.5 h-3.5 bg-[#c5a059] animate-pulse delay-150" />
                          </div>
                        ) : (
                          <span className="font-cinzel text-xs text-[#c5a059]">
                            {index + 1}
                          </span>
                        )}
                      </div>

                      {/* Track Info */}
                      <div className="min-w-0">
                        <div className="flex items-baseline space-x-2">
                          <p
                            className={`font-serif text-sm sm:text-base font-semibold truncate ${
                              isCurrent ? 'text-[#fff7e6] gold-glow-subtle' : 'group-hover:text-[#fff5e1]'
                            }`}
                          >
                            {track.title}
                          </p>
                          {track.hindiTitle && (
                            <span className="font-devanagari text-xs text-[#ebd18e]/80 hidden sm:inline truncate">
                              ({track.hindiTitle})
                            </span>
                          )}
                        </div>
                        <p className="font-artistic-serif text-xs text-[#dfc38a] truncate">
                          {track.artist} • <span className="italic">{track.filmOrAlbum}</span> ({track.year})
                          {track.raag && (
                            <span className="ml-1 text-[#ecd18e]/70 hidden md:inline">
                              • {track.raag}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Duration & Indicator */}
                    <div className="flex items-center space-x-3 flex-shrink-0">
                      {track.couplet && (
                        <Sparkles className="w-3.5 h-3.5 text-[#c5a059]/40 group-hover:text-[#c5a059] transition-colors hidden sm:block" />
                      )}
                      <span className="font-cinzel text-xs text-[#c5a059]/80 tabular-nums">
                        {track.formattedDuration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div
              id="tracklist-footer"
              className="px-6 py-3 border-t border-[#c5a059]/15 bg-black/40 flex items-center justify-between text-xs text-[#c5a059]/70 font-serif"
            >
              <span>शाही महफ़िल संग्रह</span>
              <span>{playlist.length} masterworks in classical sequence</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
