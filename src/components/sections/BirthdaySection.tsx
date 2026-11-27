import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { BirthdayCake1st, WhimsicalBalloon, FluffyCloud, StarSparkle } from '../common/SvgIllustrations';
import { Sparkles, Heart, Gift, PartyPopper, Calendar } from 'lucide-react';

interface BirthdaySectionProps {
  birthdayDate?: string;
}

export const BirthdaySection: React.FC<BirthdaySectionProps> = ({
  birthdayDate = "29 November 2026",
}) => {
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  const triggerCelebration = () => {
    setCelebrationCount((prev) => prev + 1);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 3000);

    // Multi-stage luxury baby confetti blast
    const colors = ['#79B3EC', '#DFB15B', '#FAF6EE', '#E1EDF9', '#FFFFFF', '#F8B6C3'];

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
    }, 400);
  };

  return (
    <section id="birthday" className="relative py-28 px-4 md:px-8 bg-gradient-to-b from-[#070D18] via-[#0B1528] to-[#0F1E38] overflow-hidden text-center text-white">
      {/* Whimsical Floating Balloons */}
      <div className="absolute top-16 left-6 md:left-20 animate-float-slow pointer-events-none">
        <WhimsicalBalloon color="blue" size={60} />
      </div>
      <div className="absolute top-12 right-6 md:right-24 animate-float-delayed pointer-events-none">
        <WhimsicalBalloon color="gold" size={56} />
      </div>
      <div className="absolute bottom-20 left-12 animate-float-gentle hidden sm:block pointer-events-none">
        <WhimsicalBalloon color="white" size={48} />
      </div>

      {/* Clouds & Sparkles */}
      <div className="absolute top-8 left-1/3 opacity-25 pointer-events-none">
        <FluffyCloud size={140} />
      </div>
      <div className="absolute bottom-8 right-1/4 opacity-25 pointer-events-none">
        <FluffyCloud size={160} />
      </div>
      <div className="absolute top-28 right-1/3 animate-spin pointer-events-none" style={{ animationDuration: '10s' }}>
        <StarSparkle size={22} color="#F5CE66" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Animated Big Number 1 */}
        <div className="relative inline-block mb-6">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto flex items-center justify-center rounded-full bg-gradient-to-tr from-slate-900 via-[#162D52] to-slate-900 shadow-gold-glow border-4 border-pastel-gold/40 animate-pulse-soft">
            <span className="font-serif text-7xl sm:text-8xl font-black bg-gradient-to-b from-blue-300 via-pastel-gold to-amber-500 bg-clip-text text-transparent drop-shadow-md select-none">
              1
            </span>
            {/* Little Crown on the Number 1 */}
            <span className="absolute -top-3 text-2xl sm:text-3xl animate-bounce">
              👑
            </span>
          </div>

          {/* Floating Hearts effect on click */}
          {showHearts && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <span className="text-3xl animate-ping absolute -top-10 text-red-400">❤️</span>
              <span className="text-2xl animate-ping absolute -left-12 text-pastel-gold delay-100">✨</span>
              <span className="text-2xl animate-ping absolute -right-12 text-pastel-blue-400 delay-200">💙</span>
            </div>
          )}
        </div>

        {/* Headings */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/40 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4">
          <PartyPopper className="w-4 h-4" />
          <span>The Big Celebration</span>
          <PartyPopper className="w-4 h-4" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-3 drop-shadow-md">
          IT'S MY FIRST BIRTHDAY!
        </h2>

        <p className="font-serif italic text-lg sm:text-2xl text-slate-300 max-w-xl mx-auto mb-4 font-light">
          "One year of being everyone's favourite little prince, a lifetime of being loved!"
        </p>

        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900/80 shadow-md border border-pastel-gold/30 text-sm font-medium text-slate-200 mb-10">
          <Calendar className="w-4 h-4 text-pastel-gold" />
          <span className="font-bold text-pastel-gold">{birthdayDate}</span>
          <span className="text-slate-500">•</span>
          <span>Turning 1 Year Old</span>
        </div>

        {/* Birthday Cake Illustration */}
        <div className="relative mx-auto mb-10 flex flex-col items-center">
          <div className="relative group p-4 rounded-3xl bg-slate-900/70 backdrop-blur-md shadow-luxury border-2 border-dashed border-pastel-gold/30 hover:scale-105 transition-transform duration-300">
            <BirthdayCake1st size={200} />
            <p className="text-xs text-pastel-gold font-medium mt-2 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Make a wish for Little Prince Hasni Abbasi!</span>
            </p>
          </div>
        </div>

        {/* Celebrate CTA Button */}
        <div>
          <button
            onClick={triggerCelebration}
            className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-pastel-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-pastel-gold text-slate-950 font-black text-lg shadow-gold-glow hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <PartyPopper className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span>Celebrate Hasni's Birthday! 🎉</span>
            <Sparkles className="w-5 h-5 text-slate-950 animate-spin" style={{ animationDuration: '5s' }} />
          </button>

          {celebrationCount > 0 && (
            <p className="mt-3 text-xs font-semibold text-pastel-blue-300 animate-fadeIn">
              Celebrated {celebrationCount} {celebrationCount === 1 ? 'time' : 'times'} with showers of love and confetti! 🎉
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
