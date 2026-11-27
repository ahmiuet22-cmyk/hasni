import React from 'react';
import { TeddyBear, FluffyCloud, StarSparkle } from '../common/SvgIllustrations';
import { Heart, Quote } from 'lucide-react';

interface LittleNoteSectionProps {
  noteText?: string;
}

export const LittleNoteSection: React.FC<LittleNoteSectionProps> = ({
  noteText = "One year ago, a tiny little miracle entered our lives and made everything more beautiful. Your little smiles, innocent eyes, tiny hands and endless giggles have filled our hearts with a happiness we never knew before. You are our biggest blessing and our sweetest reason to smile.",
}) => {
  return (
    <section className="relative py-20 px-4 md:px-8 bg-[#0B1528] overflow-hidden text-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-6 right-10 opacity-30 pointer-events-none">
        <FluffyCloud size={140} />
      </div>
      <div className="absolute bottom-8 left-8 opacity-25 pointer-events-none">
        <FluffyCloud size={120} />
      </div>
      <div className="absolute top-12 left-1/4 pointer-events-none animate-pulse">
        <StarSparkle size={18} color="#F5CE66" />
      </div>
      <div className="absolute bottom-12 right-1/4 pointer-events-none animate-pulse">
        <StarSparkle size={16} color="#79B3EC" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Scrapbook Card */}
        <div className="relative rounded-3xl glass-card bg-slate-900/80 p-8 sm:p-12 md:p-16 shadow-luxury border-2 border-dashed border-pastel-gold/40">
          {/* Decorative Corner Pins / Stamps */}
          <div className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-pastel-gold shadow-md flex items-center justify-center text-slate-950 text-[10px] font-bold">
            ★
          </div>
          <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-pastel-gold shadow-md flex items-center justify-center text-slate-950 text-[10px] font-bold">
            ★
          </div>
          <div className="absolute -bottom-3 -left-3 w-7 h-7 rounded-full bg-pastel-blue-400 shadow-md flex items-center justify-center text-slate-950 text-[10px] font-bold">
            ♥
          </div>
          <div className="absolute -bottom-3 -right-3 w-7 h-7 rounded-full bg-pastel-blue-400 shadow-md flex items-center justify-center text-slate-950 text-[10px] font-bold">
            ♥
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Left: Decorative Teddy Bear */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <div className="relative p-4 rounded-full bg-gradient-to-b from-slate-800 to-slate-900 shadow-inner border border-pastel-gold/30">
                <TeddyBear size={170} hasCrown={true} />
              </div>
              <span className="font-cursive text-2xl text-pastel-gold mt-2">
                Our Little Miracle
              </span>
            </div>

            {/* Right: Emotional Note */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-pastel-gold font-cursive text-2xl mb-1">
                <Quote className="w-5 h-5 text-pastel-gold rotate-180" />
                <span>From the Heart</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-5 leading-snug">
                A Letter to My Dearest Hasni
              </h3>

              <p className="font-serif italic text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-light mb-6">
                "{noteText}"
              </p>

              <div className="flex items-center justify-center md:justify-start gap-2 text-pastel-gold font-semibold text-sm">
                <span>With All My Love</span>
                <Heart className="w-4 h-4 fill-pastel-gold text-pastel-gold" />
                <span>• Your Proud Mmau ❤️</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
