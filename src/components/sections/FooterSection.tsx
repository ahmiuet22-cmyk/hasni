import React from 'react';
import { Heart, Sparkles, ArrowUp } from 'lucide-react';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-14 px-4 md:px-8 bg-gradient-to-b from-[#0F1E38] to-[#070D18] border-t border-pastel-gold/20 text-center overflow-hidden text-white">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-11 h-11 rounded-full bg-slate-800 shadow-md text-pastel-gold hover:text-white hover:bg-slate-700 hover:scale-110 flex items-center justify-center transition-all mb-8 border border-pastel-gold/40"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        {/* Footer Text */}
        <p className="font-cursive text-3xl sm:text-4xl text-pastel-gold mb-2">
          "Made with endless love, just for Hasni."
        </p>

        <p className="font-serif text-sm sm:text-base text-slate-300 font-medium tracking-wide mb-3">
          Hasni Abbasi • Our First Year Together • Forever Memories
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-pastel-gold/40 text-xs font-semibold text-pastel-gold shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>28.11.2026</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <p className="mt-8 text-[11px] text-slate-400 opacity-90 flex items-center justify-center gap-1">
          <span>Hasni Abbasi • ONEderful Year – First Birthday Scrapbook</span>
          <Heart className="w-3 h-3 text-red-400 fill-red-400" />
        </p>
      </div>
    </footer>
  );
};
