import React from 'react';
import { TeddyBear, FluffyCloud, StarSparkle } from '../common/SvgIllustrations';
import { Heart, Sparkles, Moon } from 'lucide-react';

export const WishesSection: React.FC = () => {
  return (
    <section id="wishes" className="relative py-24 px-4 md:px-8 bg-[#0B1528] overflow-hidden text-white">
      {/* Decorative Cloud */}
      <div className="absolute top-12 left-10 opacity-20 pointer-events-none">
        <FluffyCloud size={150} />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none">
        <FluffyCloud size={170} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Card */}
        <div className="relative rounded-[2.5rem] glass-card bg-slate-900/85 p-8 sm:p-12 md:p-16 shadow-gold-glow border border-pastel-gold/35">
          {/* Top Teddy illustration */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <TeddyBear size={130} hasCrown={true} />
              <div className="absolute -top-2 -right-2 animate-spin" style={{ animationDuration: '8s' }}>
                <StarSparkle size={20} color="#F5CE66" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold uppercase tracking-wider mb-4">
            <Moon className="w-3.5 h-3.5 text-pastel-gold" />
            <span>Blessings & Prayers</span>
            <Sparkles className="w-3.5 h-3.5 text-pastel-gold" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 drop-shadow-md">
            A Thousand Prayers for You
          </h2>

          {/* Special Prayer Text */}
          <div className="relative max-w-2xl mx-auto mb-10 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-pastel-gold/30">
            <p className="font-serif text-lg sm:text-2xl text-slate-100 leading-relaxed font-normal mb-3">
              "May Allah bless my dearest nephew Hasni Abbasi with a life full of happiness, good health, endless success and beautiful moments. May you always keep smiling, growing and spreading joy wherever you go. You will always be loved beyond words. Ameen."
            </p>
          </div>

          {/* Closing */}
          <div className="space-y-2">
            <h3 className="font-cursive text-3xl sm:text-5xl text-pastel-gold font-normal">
              Happy 1st Birthday, My Prince Hasni!
            </h3>
            <p className="text-sm sm:text-base font-serif text-slate-300 font-medium flex items-center justify-center gap-1.5">
              <span>With endless love, forever and always, for you.</span>
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
