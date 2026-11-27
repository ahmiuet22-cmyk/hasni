import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { TeddyBear, StarSparkle, FluffyCloud, CrescentMoon } from './SvgIllustrations';
import { Play, Sparkles, Heart, PartyPopper } from 'lucide-react';
import { playBirthdaySong } from '../../utils/audioController';

interface LoadingIntroProps {
  onComplete: () => void;
}

export const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
  // Stages: 'play_prompt' -> 'countdown' -> 'mamu_wish'
  const [stage, setStage] = useState<'play_prompt' | 'countdown' | 'mamu_wish'>('play_prompt');
  const [countdown, setCountdown] = useState<number>(9);
  const [isFading, setIsFading] = useState<boolean>(false);

  // Trigger celebration confetti
  const fireConfetti = () => {
    const colors = ['#F5CE66', '#DFB15B', '#79B3EC', '#FFFFFF', '#F8B6C3', '#E1EDF9'];
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors,
      });
    }, 300);
  };

  // Start Song and start 10 to 1 countdown
  const handleStart = () => {
    playBirthdaySong();
    setStage('countdown');
    setCountdown(9);
  };

  // Countdown timer from 10 down to 1 (slowed down for dramatic suspense)
  useEffect(() => {
    if (stage !== 'countdown') return;

    if (countdown > 1) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1450);
      return () => clearTimeout(timer);
    } else if (countdown === 1) {
      const timer = setTimeout(() => {
        setStage('mamu_wish');
        fireConfetti();
      }, 1450);
      return () => clearTimeout(timer);
    }
  }, [stage, countdown]);

  const handleFinish = () => {
    window.scrollTo(0, 0);
    setIsFading(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      onComplete();
    }, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#060D1A] via-[#0B1528] to-[#0F1E38] text-white transition-opacity duration-700 overflow-hidden px-4 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background soft glowing ambient circles */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-pastel-blue-600/15 blur-3xl -top-32 -left-32 animate-pulse-soft pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-pastel-gold/15 blur-3xl -bottom-32 -right-32 animate-pulse-soft pointer-events-none" />

      {/* Floating subtle clouds & stars */}
      <div className="absolute top-10 left-8 opacity-25 animate-float-slow pointer-events-none">
        <FluffyCloud size={130} />
      </div>
      <div className="absolute top-20 right-10 opacity-20 animate-float-delayed pointer-events-none">
        <FluffyCloud size={150} />
      </div>
      <div className="absolute top-12 right-28 opacity-40 hidden sm:block pointer-events-none">
        <CrescentMoon size={60} />
      </div>

      {/* ---------------- STAGE 1: PLAY SONG PROMPT ---------------- */}
      {stage === 'play_prompt' && (
        <div className="relative flex flex-col items-center text-center max-w-lg z-10 animate-fadeIn">
          {/* Crowned Teddy Bear */}
          <div className="relative mb-6 animate-float-gentle">
            <TeddyBear size={160} hasCrown={true} />
            <div className="absolute -top-3 -right-3 animate-spin" style={{ animationDuration: '8s' }}>
              <StarSparkle size={28} color="#F5CE66" />
            </div>
            <div className="absolute top-1/2 -left-4 animate-bounce">
              <StarSparkle size={20} color="#79B3EC" />
            </div>
          </div>

          <span className="font-cursive text-3xl sm:text-5xl text-pastel-gold mb-2 drop-shadow-md">
            Our Little Prince Hasni
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white mb-3">
            A Royal Surprise is Waiting
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-md font-light leading-relaxed">
            Turn up your volume and tap below to start the magical birthday celebration!
          </p>

          {/* Big Glowing "Play Song" Button */}
          <button
            onClick={handleStart}
            className="group relative inline-flex items-center gap-3.5 px-9 py-5 rounded-full bg-gradient-to-r from-pastel-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-pastel-gold text-slate-950 font-black text-lg sm:text-xl shadow-gold-glow hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-full bg-slate-950/90 text-pastel-gold flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </div>
            <span>Play Song & Start</span>
            <Sparkles className="w-5 h-5 text-slate-950 animate-spin" style={{ animationDuration: '5s' }} />
          </button>
        </div>
      )}

      {/* ---------------- STAGE 2: 10 TO 1 COUNTDOWN ---------------- */}
      {stage === 'countdown' && (
        <div className="relative flex flex-col items-center text-center z-10 animate-fadeIn">
          <p className="font-serif uppercase tracking-widest text-xs sm:text-sm text-pastel-gold mb-4 font-semibold">
            ✨ Get Ready for Hasni's Big Surprise ✨
          </p>

          {/* Large Animated Number */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-slate-900/90 border-4 border-pastel-gold/50 shadow-gold-glow flex items-center justify-center mb-6">
            <span
              key={countdown}
              className="font-serif text-8xl sm:text-9xl font-black bg-gradient-to-b from-white via-pastel-gold to-amber-500 bg-clip-text text-transparent drop-shadow-lg animate-pulse"
            >
              {countdown}
            </span>
            <span className="absolute -top-3 text-3xl animate-bounce">👑</span>
          </div>

          <p className="font-cursive text-2xl sm:text-3xl text-slate-300">
            Counting down the moments of pure love...
          </p>
        </div>
      )}

      {/* ---------------- STAGE 3: HAPPY BIRTHDAY TO YOU HASNI FROM MAMU ---------------- */}
      {stage === 'mamu_wish' && (
        <div className="relative flex flex-col items-center text-center max-w-2xl z-10 animate-fadeIn">
          {/* Party Icon */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pastel-gold to-amber-600 text-slate-950 flex items-center justify-center shadow-gold-glow mb-4 animate-bounce">
            <PartyPopper className="w-10 h-10" />
          </div>

          <span className="font-serif uppercase tracking-widest text-xs sm:text-sm text-pastel-gold font-bold mb-2">
            🎂 IT'S CELEBRATION TIME 🎂
          </span>

          {/* Main Requested Heading */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight mb-3 drop-shadow-lg">
            Happy Birthday To You <br />
            <span className="bg-gradient-to-r from-blue-300 via-pastel-gold to-amber-400 bg-clip-text text-transparent">
              Hasni!
            </span>
          </h1>

          {/* "From Mamu..." */}
          <div className="inline-block p-4 sm:p-5 rounded-3xl bg-slate-900/80 border-2 border-dashed border-pastel-gold/50 shadow-luxury mb-6">
            <h2 className="font-cursive text-4xl sm:text-6xl text-pastel-gold font-normal mb-1">
              From the Heart ❤️
            </h2>
            <p className="font-serif italic text-sm sm:text-base text-slate-300">
              "To my beloved nephew Hasni Abbasi, you bring endless happiness into our lives!"
            </p>
          </div>

          {/* Start Button */}
          <button
            onClick={handleFinish}
            className="group relative inline-flex items-center gap-3 px-12 py-5 rounded-full bg-gradient-to-r from-pastel-gold via-amber-500 to-amber-600 hover:from-amber-400 hover:to-pastel-gold text-slate-950 font-black text-xl shadow-gold-glow hover:scale-105 transition-all duration-300"
          >
            <span>Start</span>
            <Heart className="w-5 h-5 fill-slate-950 text-slate-950 group-hover:scale-125 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
};
