import React, { useRef } from 'react';
import { X, Play, Calendar, Film } from 'lucide-react';
import { VideoMemory } from '../../types';

interface VideoModalProps {
  video: VideoMemory | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  isOpen,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!isOpen || !video) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn text-white">
      <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden glass-card bg-[#0B1528] shadow-2xl border border-pastel-gold/40">
        {/* Top Header */}
        <div className="p-4 md:p-6 pb-2 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-slate-800 text-pastel-gold border border-pastel-gold/30">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-white">
                {video.title}
              </h3>
              <p className="text-xs text-pastel-gold font-medium">{video.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player or Placeholder */}
        <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
          {video.videoSrc ? (
            <video
              ref={videoRef}
              src={video.videoSrc}
              controls
              autoPlay
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center text-white">
              <div className="w-20 h-20 rounded-full bg-pastel-gold/20 text-pastel-gold flex items-center justify-center shadow-lg mb-4 border border-pastel-gold/40">
                <Play className="w-9 h-9 fill-current ml-1" />
              </div>
              <h4 className="font-serif text-xl font-semibold mb-2">Video Placeholder for Hasni</h4>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Video will be available soon.
              </p>
            </div>
          )}
        </div>

        {/* Video Details */}
        <div className="p-4 md:p-6 bg-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-800">
          <div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              {video.description}
            </p>
            <div className="flex items-center gap-2 mt-2 text-xs text-pastel-gold font-medium">
              <Calendar className="w-3.5 h-3.5 text-pastel-gold" />
              <span>Recorded: {video.date}</span>
              {video.duration && (
                <span className="ml-2 text-slate-400">• Duration: {video.duration}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};