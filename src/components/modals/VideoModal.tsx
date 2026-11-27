import React, { useRef } from 'react';
import { X, Play, Upload, Calendar, Film } from 'lucide-react';
import { VideoMemory } from '../../types';

interface VideoModalProps {
  video: VideoMemory | null;
  isOpen: boolean;
  onClose: () => void;
  onTriggerUpload: (key: string, title: string) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  isOpen,
  onClose,
  onTriggerUpload,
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
              onClick={() => onTriggerUpload(`video_${video.id}`, video.title)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pastel-gold/20 hover:bg-pastel-gold/30 text-pastel-gold text-xs font-semibold transition-all border border-pastel-gold/30"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Replace Video</span>
            </button>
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
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center text-white">
              <div
                onClick={() => onTriggerUpload(`video_${video.id}`, video.title)}
                className="w-20 h-20 rounded-full bg-pastel-gold/20 hover:bg-pastel-gold hover:text-slate-950 text-pastel-gold hover:scale-110 flex items-center justify-center cursor-pointer shadow-lg transition-all mb-4 border border-pastel-gold/40"
              >
                <Play className="w-9 h-9 fill-current ml-1" />
              </div>
              <h4 className="font-serif text-xl font-semibold mb-2">Video Placeholder for Hasni</h4>
              <p className="text-xs text-slate-400 max-w-sm mb-4 leading-relaxed">
                Click "Replace Video" or upload your recorded video memory of Hasni Abbasi.
              </p>
              <button
                onClick={() => onTriggerUpload(`video_${video.id}`, video.title)}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold text-xs shadow-md hover:scale-105 transition-all flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Baby Video (.mp4, .mov, .webm)
              </button>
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
