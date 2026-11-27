import React, { useState } from 'react';
import { GalleryPhoto } from '../../types';
import { Sparkles, Camera, Plus, Filter, Heart } from 'lucide-react';
import { FluffyCloud, StarSparkle } from '../common/SvgIllustrations';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onPhotoClick: (index: number) => void;
  onUploadPhoto: (key: string, title: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  photos,
  onPhotoClick,
  onUploadPhoto,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All Memories');

  const categories = [
    'All Memories',
    'Cute Smiles',
    'Family Moments',
    'Little Adventures',
    'Special Days',
  ];

  const filteredPhotos =
    activeCategory === 'All Memories'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" className="relative py-24 px-4 md:px-8 bg-[#0B1528] overflow-hidden text-white">
      {/* Background decorations */}
      <div className="absolute top-8 left-1/4 opacity-40 pointer-events-none">
        <StarSparkle size={18} color="#F5CE66" />
      </div>
      <div className="absolute top-20 right-10 opacity-25 pointer-events-none">
        <FluffyCloud size={170} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Scrapbook</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Our Sweet Memories
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-slate-300 font-light">
            "Every picture tells our story of love, laughter & cuddles."
          </p>
        </div>

        {/* Filter Category Tabs & Add Photo Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-800">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-pastel-gold border border-slate-700/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Upload New Memory Button */}
          <button
            onClick={() => onUploadPhoto(`gal_custom_${Date.now()}`, 'New Gallery Memory')}
            className="flex-shrink-0 px-4 py-2 rounded-full bg-gradient-to-r from-pastel-blue-500 to-blue-600 text-white text-xs font-semibold shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Memory Photo</span>
          </button>
        </div>

        {/* Masonry / Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative rounded-3xl bg-slate-900/80 p-3 shadow-md hover:shadow-gold-glow border border-pastel-gold/20 hover:border-pastel-gold/50 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo Frame Container */}
              <div
                onClick={() => onPhotoClick(index)}
                className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#142646] to-[#0A1424] cursor-pointer"
              >
                {photo.image ? (
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center group-hover:bg-slate-800/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-slate-800 shadow-sm flex items-center justify-center text-pastel-gold mb-2 group-hover:scale-110 transition-transform border border-pastel-gold/30">
                      <Camera className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-xs font-bold text-white line-clamp-1 mb-1">
                      {photo.title}
                    </span>
                    <span className="text-[10px] text-slate-400">Tap to view or upload</span>
                  </div>
                )}

                {/* Category Pill Tag */}
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm text-pastel-gold text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-sm border border-pastel-gold/30">
                  {photo.category}
                </span>

                {/* Favorite Heart Tag */}
                {photo.favorite && (
                  <span className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-sm text-red-400 p-1 rounded-full shadow-sm border border-red-400/30">
                    <Heart className="w-3.5 h-3.5 fill-red-400" />
                  </span>
                )}
              </div>

              {/* Caption & Controls below */}
              <div className="p-2 pt-3 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-100 line-clamp-1">
                    {photo.title}
                  </h4>
                  <p className="text-[11px] text-pastel-gold">{photo.date}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onUploadPhoto(photo.id, photo.title);
                  }}
                  title="Upload / Replace Photo"
                  className="p-1.5 rounded-full hover:bg-slate-800 text-pastel-gold hover:text-white transition-colors"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 italic">
            Tip: You can upload your own photos for Hasni Abbasi for any placeholder by clicking the camera icon or tapping on the photo!
          </p>
        </div>
      </div>
    </section>
  );
};
