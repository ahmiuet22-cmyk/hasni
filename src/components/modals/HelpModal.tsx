import React from 'react';
import { X, Sparkles, Image, Video, HelpCircle, CheckCircle2, Heart } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn text-white">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card bg-[#0B1528] p-6 md:p-8 shadow-2xl border border-pastel-gold/40">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-slate-800 text-pastel-gold border border-pastel-gold/30 mb-2">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            How to Upload & Personalize Photos
          </h3>
          <p className="text-sm text-slate-300 mt-1 font-light">
            Designed specifically so you can easily customize all memories of Little Prince Hasni Abbasi!
          </p>
        </div>

        <div className="space-y-6 text-sm text-slate-200">
          {/* Method 1: Instant Browser Upload */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-pastel-gold/30">
            <div className="flex items-center gap-2.5 font-serif text-lg font-bold text-pastel-gold mb-2">
              <span className="w-6 h-6 rounded-full bg-pastel-gold text-slate-950 font-bold text-xs flex items-center justify-center">1</span>
              <span>Option A: Instant Browser Upload (Zero Code)</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-3">
              You can personalize the entire website directly from your phone, tablet or computer!
            </p>
            <ul className="space-y-2 text-xs md:text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastel-gold mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Click on any placeholder or "Replace Photo" button</strong> anywhere on the page (in the Hero, Month-by-Month cards, Gallery, or Videos).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastel-gold mt-0.5 flex-shrink-0" />
                <span>
                  Select your baby photo (JPG, PNG, HEIC, WebP) or video (MP4, MOV).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastel-gold mt-0.5 flex-shrink-0" />
                <span>
                  Click <strong>"Save to Memories"</strong>. The photo is instantly saved in your browser storage and will remain there whenever you return!
                </span>
              </li>
            </ul>
          </div>

          {/* Method 2: Permanent Code Files */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-pastel-gold/30">
            <div className="flex items-center gap-2.5 font-serif text-lg font-bold text-pastel-gold mb-2">
              <span className="w-6 h-6 rounded-full bg-pastel-gold text-slate-950 font-bold text-xs flex items-center justify-center">2</span>
              <span>Option B: Permanent Project Files (For Deployment / Hosting)</span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-3">
              If you are hosting this website permanently for family on Vercel, Netlify, or GitHub Pages:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-xs md:text-sm">
              <li>
                Place all your baby photos in the folder: <br />
                <code className="inline-block mt-1 bg-slate-800 px-2 py-1 rounded text-pastel-gold font-mono text-xs border border-pastel-gold/20">
                  public/assets/photos/
                </code>
              </li>
              <li>
                Place your baby videos in: <br />
                <code className="inline-block mt-1 bg-slate-800 px-2 py-1 rounded text-pastel-gold font-mono text-xs border border-pastel-gold/20">
                  public/assets/videos/
                </code>
              </li>
              <li>
                Open <code className="bg-slate-800 px-1.5 py-0.5 rounded text-pastel-gold font-mono text-xs">src/data/memories.ts</code> and edit the file paths or custom notes!
              </li>
            </ol>
          </div>

          {/* Emotional closing note */}
          <div className="text-center pt-2">
            <p className="text-xs italic text-slate-300 flex items-center justify-center gap-1.5">
              <span>Made with endless love for Hasni Abbasi's 1st birthday.</span>
              <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold text-sm shadow-md hover:from-amber-400 hover:to-pastel-gold transition-all"
          >
            Got It, Let's Celebrate!
          </button>
        </div>
      </div>
    </div>
  );
};
