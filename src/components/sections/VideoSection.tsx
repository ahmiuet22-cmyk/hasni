import React from 'react';
import { VideoMemory } from '../../types';
import { Sparkles, Play, Calendar, Film, Upload } from 'lucide-react';
import { FluffyCloud, StarSparkle } from '../common/SvgIllustrations';

interface VideoSectionProps {
  videos: VideoMemory[];
  onVideoClick: (video: VideoMemory) => void;
  onUploadVideo: (key: string, title: string) => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({
  videos,
  onVideoClick,
  onUploadVideo,
}) => {
  return (
    <section id="videos" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-[#0B1528] via-[#0F1E38] to-[#070D18] overflow-hidden text-white">
      {/* Decorative SVG Clouds & Stars */}
      <div className="absolute top-12 left-10 opacity-30 pointer-events-none">
        <FluffyCloud size={150} />
      </div>
      <div className="absolute bottom-10 right-10 opacity-25 pointer-events-none">
        <StarSparkle size={20} color="#F5CE66" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>Precious Film Clips</span>
            <Sparkles className="w-3.5 h-3.5 text-pastel-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Hasni in Motion
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-slate-300 font-light">
            "Moments that are too precious for just one picture — captured forever."
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid, index) => (
            <div
              key={vid.id}
              className={`rounded-3xl bg-slate-900/80 p-4 shadow-md hover:shadow-gold-glow border border-pastel-gold/20 hover:border-pastel-gold/50 transition-all duration-300 flex flex-col justify-between group ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Thumbnail Container */}
              <div
                onClick={() => onVideoClick(vid)}
                className={`relative w-full rounded-2xl overflow-hidden bg-slate-950 cursor-pointer border border-pastel-gold/20 ${
                  index === 0 ? 'aspect-[16/9]' : 'aspect-video'
                }`}
              >
                {vid.posterSrc ? (
                  <img
                    src={vid.posterSrc}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-[#060D1A] via-[#10203D] to-[#0A1426] flex items-center justify-center p-6 text-center">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-slate-800/80 backdrop-blur-md flex items-center justify-center text-pastel-gold group-hover:scale-110 group-hover:bg-pastel-gold group-hover:text-slate-950 transition-all shadow-lg border border-pastel-gold/30">
                        <Play className="w-7 h-7 fill-current ml-1" />
                      </div>
                      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-pastel-gold animate-ping" />
                    </div>
                  </div>
                )}

                {/* Duration Badge */}
                {vid.duration && (
                  <span className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-pastel-gold text-[10px] font-mono px-2 py-0.5 rounded-md border border-pastel-gold/30">
                    {vid.duration}
                  </span>
                )}

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <div className="w-14 h-14 rounded-full bg-slate-900/90 text-pastel-gold group-hover:bg-pastel-gold group-hover:text-slate-950 flex items-center justify-center shadow-lg transition-all group-hover:scale-110 border border-pastel-gold/40">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <div className="pt-4 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-pastel-gold transition-colors">
                      {vid.title}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUploadVideo(`video_${vid.id}`, vid.title);
                      }}
                      title="Upload your video file"
                      className="p-1.5 rounded-full hover:bg-slate-800 text-pastel-gold hover:text-white transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-pastel-gold font-medium mb-2">{vid.subtitle}</p>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                    {vid.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-pastel-gold" />
                    {vid.date}
                  </span>
                  <button
                    onClick={() => onVideoClick(vid)}
                    className="text-pastel-gold font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>Play Clip</span>
                    <Play className="w-2.5 h-2.5 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
