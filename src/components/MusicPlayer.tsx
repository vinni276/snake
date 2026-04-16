import React, { useState, useRef, useEffect } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.error("Audio play failed:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-fuchsia-500/30 p-6 shadow-[0_0_40px_rgba(217,70,239,0.1)]">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 rounded-full overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_20px_rgba(217,70,239,0.3)]"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-slate-900 rounded-full border border-fuchsia-500/50 shadow-inner"></div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="mb-1"
            >
              <h3 className="text-xl font-bold text-white truncate tracking-tight">{currentTrack.title}</h3>
              <p className="text-sm text-fuchsia-400/80 font-mono uppercase tracking-widest">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex items-center gap-2 mt-3">
            <Music size={14} className="text-fuchsia-500 animate-pulse" />
            <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]"
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrev}
            className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all hover:scale-110 active:scale-95"
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>
          <button 
            onClick={handleNext}
            className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-slate-500">
          <Volume2 size={18} />
          <div className="w-16 h-1 bg-slate-800 rounded-full">
            <div className="w-2/3 h-full bg-slate-600 rounded-full"></div>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  );
};
