import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';
import { toggleBirthdaySong, subscribeAudio } from '../../utils/audioController';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeAudio((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={toggleBirthdaySong}
        aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
        className={`group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-luxury transition-all duration-300 border ${
          isPlaying
            ? 'bg-gradient-to-r from-pastel-gold via-amber-500 to-amber-600 text-slate-950 font-bold border-pastel-gold shadow-gold-glow scale-105'
            : 'glass-card bg-[#0B1528]/85 text-pastel-gold hover:text-white border-pastel-gold/30 hover:border-pastel-gold'
        }`}
      >
        <div className="relative">
          {isPlaying ? (
            <Volume2 className="w-5 h-5 animate-pulse text-slate-950" />
          ) : (
            <VolumeX className="w-5 h-5 group-hover:scale-110 transition-transform text-pastel-gold" />
          )}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-slate-950 animate-ping" />
          )}
        </div>

        <div className="flex flex-col text-left">
          <span className="text-[11px] font-semibold tracking-wide flex items-center gap-1">
            <Music className="w-3 h-3 text-pastel-gold" />
            {isPlaying ? 'Birthday Song Playing' : 'Happy Birthday Song'}
          </span>
          <span className="text-[9px] opacity-80 font-light">
            {isPlaying ? 'Tap to pause sound' : 'Tap to play music'}
          </span>
        </div>

        {/* Decorative sparkles */}
        {isPlaying && (
          <Sparkles className="w-3.5 h-3.5 text-slate-950 animate-spin" style={{ animationDuration: '6s' }} />
        )}
      </button>
    </div>
  );
};
