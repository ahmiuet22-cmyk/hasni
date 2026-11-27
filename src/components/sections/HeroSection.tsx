import React from 'react';
import { TeddyBear, WhimsicalBalloon, FluffyCloud, StarSparkle, CrescentMoon } from '../common/SvgIllustrations';
import { Heart, Sparkles, Play, Camera, Calendar } from 'lucide-react';
import { SiteConfig } from '../../types';

interface HeroSectionProps {
  config: SiteConfig;
  onExploreClick: () => void;
  onWatchVideosClick: () => void;
  onUploadHeroPhoto: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  onExploreClick,
  onWatchVideosClick,
  onUploadHeroPhoto,
}) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-gradient-to-b from-[#070D18] via-[#0B1528] to-[#0F1E38] text-white">
      {/* Dreamy Ambient Nebula & Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-pastel-blue-600/15 blur-3xl pointer-events-none animate-pulse-soft" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-pastel-gold/10 blur-3xl pointer-events-none animate-pulse-soft" />

      {/* Dreamy Ambient Clouds */}
      <div className="absolute top-10 left-[-40px] md:left-8 opacity-45 animate-float-slow pointer-events-none">
        <FluffyCloud size={160} />
      </div>
      <div className="absolute top-28 right-[-30px] md:right-12 opacity-35 animate-float-delayed pointer-events-none">
        <FluffyCloud size={190} />
      </div>
      <div className="absolute bottom-16 left-12 opacity-30 animate-float-gentle hidden lg:block pointer-events-none">
        <FluffyCloud size={140} />
      </div>

      {/* Floating Whimsical Balloons */}
      <div className="absolute top-20 left-1/4 animate-float-slow hidden md:block pointer-events-none">
        <WhimsicalBalloon color="blue" size={54} />
      </div>
      <div className="absolute top-16 right-1/4 animate-float-delayed hidden md:block pointer-events-none">
        <WhimsicalBalloon color="gold" size={50} />
      </div>
      <div className="absolute top-36 right-8 animate-float-gentle pointer-events-none">
        <WhimsicalBalloon color="cream" size={44} />
      </div>
      <div className="absolute top-44 left-6 animate-float-slow pointer-events-none">
        <WhimsicalBalloon color="white" size={48} />
      </div>

      {/* Crescent Moon & Sparkling Stars */}
      <div className="absolute top-8 right-16 md:right-32 animate-pulse-soft hidden sm:block pointer-events-none">
        <CrescentMoon size={68} />
      </div>
      <div className="absolute top-32 left-1/3 animate-spin pointer-events-none" style={{ animationDuration: '14s' }}>
        <StarSparkle size={20} color="#F5CE66" />
      </div>
      <div className="absolute bottom-36 right-1/4 animate-bounce pointer-events-none" style={{ animationDuration: '3s' }}>
        <StarSparkle size={16} color="#79B3EC" />
      </div>
      <div className="absolute top-48 left-16 animate-pulse pointer-events-none">
        <StarSparkle size={22} color="#F5CE66" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-pastel-gold/40 shadow-soft-glow mb-6 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-pastel-gold" />
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-pastel-gold">
            A 1st Birthday Tribute with Endless Love ❤️
          </span>
          <Sparkles className="w-4 h-4 text-pastel-gold" />
        </div>

        {/* Main Headings */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.15] mb-2 drop-shadow-md">
          <span className="bg-gradient-to-r from-blue-200 via-pastel-blue-300 to-pastel-gold bg-clip-text text-transparent">
            {config.title}
          </span>
        </h1>
        <h2 className="font-cursive text-4xl sm:text-6xl md:text-7xl text-pastel-gold font-normal mb-3 leading-tight drop-shadow-md">
          {config.babyName} Turns ONE
        </h2>

        {/* Subtitle */}
        <p className="font-serif italic text-base sm:text-xl text-slate-300 max-w-xl mx-auto mb-4 font-light">
          "{config.subtitle}"
        </p>

        {/* Date badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 shadow-md border border-pastel-gold/30 text-xs sm:text-sm font-medium text-slate-200 mb-8 backdrop-blur-md">
          <Calendar className="w-4 h-4 text-pastel-gold" />
          <span className="font-bold text-pastel-gold">{config.birthdayDate}</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">A Milestone of Pure Joy</span>
        </div>

        {/* Large Editable Baby Photo Frame */}
        <div className="relative group mb-10">
          {/* Glowing Aura */}
          <div className="absolute -inset-3 bg-gradient-to-r from-pastel-blue-500/30 via-pastel-gold/40 to-pastel-blue-400/30 rounded-[2.5rem] blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Decorative Teddy on Photo Corner */}
          <div className="absolute -top-10 -right-6 z-20 animate-float-gentle hidden sm:block pointer-events-none">
            <TeddyBear size={95} hasCrown={true} />
          </div>

          {/* Photo Card Frame */}
          <div className="relative w-64 sm:w-72 md:w-80 h-80 sm:h-96 rounded-[2rem] bg-gradient-to-b from-[#142646] to-[#0D1A30] p-3 shadow-luxury border-2 border-pastel-gold/40 transition-transform duration-300 group-hover:scale-[1.02]">
            {config.heroImage ? (
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                <img
                  src={config.heroImage}
                  alt={config.babyName}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={onUploadHeroPhoto}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs font-medium backdrop-blur-sm transition-all flex items-center gap-1.5 border border-white/20"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Change
                </button>
              </div>
            ) : (
              <div
                onClick={onUploadHeroPhoto}
                role="button"
                tabIndex={0}
                className="w-full h-full rounded-[1.5rem] bg-gradient-to-b from-[#122340] via-[#0E1C33] to-[#0A1424] border-2 border-dashed border-pastel-blue-400/40 hover:border-pastel-gold flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all group-hover:shadow-soft-glow"
              >
                <div className="w-16 h-16 rounded-full bg-slate-800 shadow-md flex items-center justify-center text-pastel-gold mb-3 group-hover:scale-110 group-hover:bg-pastel-gold group-hover:text-slate-900 transition-all border border-pastel-gold/30">
                  <Camera className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-lg font-bold text-slate-100 mb-1">
                  Hasni's 1st Birthday Photo
                </h4>
                <p className="text-xs text-slate-300 mb-4 max-w-[200px] leading-relaxed">
                  Click to upload portrait of Little Prince Hasni Abbasi!
                </p>
                <span className="px-4 py-2 rounded-full bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold text-xs shadow-md hover:scale-105 transition-all flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Upload Photo
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 z-20">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-pastel-blue-500 via-blue-600 to-pastel-gold hover:from-pastel-blue-600 hover:to-amber-500 text-white font-bold text-base shadow-soft-glow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
          >
            <span>Our Sweet Memories</span>
            <Heart className="w-4 h-4 fill-white text-white group-hover:scale-125 transition-transform" />
          </button>

          <button
            onClick={onWatchVideosClick}
            className="w-full sm:w-auto px-7 py-4 rounded-full glass-card hover:bg-slate-800/80 text-pastel-gold hover:text-white font-semibold text-base border border-pastel-gold/40 shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-pastel-gold fill-pastel-gold" />
            <span>Watch Our Videos</span>
          </button>
        </div>
      </div>
    </section>
  );
};
