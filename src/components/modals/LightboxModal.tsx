import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Tag, Upload } from 'lucide-react';
import { GalleryPhoto } from '../../types';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onTriggerUpload: (key: string, title: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
  onTriggerUpload,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || currentIndex < 0 || currentIndex >= photos.length) return null;

  const photo = photos[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md transition-all duration-300">
      {/* Top Bar Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between text-white z-20 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-pastel-blue-500/80 text-white text-xs font-medium tracking-wide">
            {photo.category}
          </span>
          <span className="text-xs text-gray-300 font-light">
            {currentIndex + 1} of {photos.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onTriggerUpload(photo.id, photo.title)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition-all"
          >
            <Upload className="w-3.5 h-3.5 text-pastel-gold" />
            <span>Replace Photo</span>
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation Left */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all z-20 hidden sm:flex items-center justify-center"
        aria-label="Previous photo"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Navigation Right */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all z-20 hidden sm:flex items-center justify-center"
        aria-label="Next photo"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Center Image Container */}
      <div className="relative max-w-4xl max-h-[85vh] w-full px-4 flex flex-col items-center justify-center">
        {photo.image ? (
          <img
            src={photo.image}
            alt={photo.title}
            className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl transition-transform duration-300 select-none border border-pastel-gold/30"
          />
        ) : (
          <div
            onClick={() => onTriggerUpload(photo.id, photo.title)}
            className="w-80 h-96 rounded-2xl bg-gradient-to-b from-[#142646] via-[#0E1C33] to-[#0A1424] flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-pastel-gold/60 cursor-pointer hover:scale-105 transition-transform shadow-gold-glow"
          >
            <div className="w-16 h-16 rounded-full bg-slate-800 shadow-md flex items-center justify-center text-pastel-gold mb-4 border border-pastel-gold/40">
              <Upload className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-xl font-bold text-white mb-2">{photo.title}</h4>
            <p className="text-xs text-slate-300 mb-4">{photo.caption}</p>
            <span className="px-4 py-2 rounded-full bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 text-xs font-bold shadow-md">
              Tap to Upload Photo of Hasni
            </span>
          </div>
        )}

        {/* Caption & Details below */}
        <div className="mt-4 text-center max-w-xl text-white">
          <h3 className="font-serif text-lg md:text-xl font-semibold mb-1">{photo.title}</h3>
          <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
            {photo.caption}
          </p>
          <div className="flex items-center justify-center gap-4 mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-pastel-gold" />
              {photo.date}
            </span>
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-pastel-blue-300" />
              {photo.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
