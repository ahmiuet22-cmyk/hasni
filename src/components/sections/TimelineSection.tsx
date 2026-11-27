import React, { useState } from 'react';
import { Milestone } from '../../types';
import { Calendar, Sparkles, Camera, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { StarSparkle, FluffyCloud } from '../common/SvgIllustrations';

interface TimelineSectionProps {
  milestones: Milestone[];
  onUploadPhoto: (key: string, title: string) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  milestones,
  onUploadPhoto,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<number>(1);

  const activeMilestone = milestones.find((m) => m.month === selectedMonth) || milestones[0];

  const handlePrev = () => {
    setSelectedMonth((prev) => (prev > 1 ? prev - 1 : 12));
  };

  const handleNext = () => {
    setSelectedMonth((prev) => (prev < 12 ? prev + 1 : 1));
  };

  return (
    <section id="milestones" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-[#0F1E38] via-[#0B1528] to-[#070D18] overflow-hidden text-white">
      {/* Decorative Background */}
      <div className="absolute top-10 right-10 opacity-30 pointer-events-none">
        <FluffyCloud size={160} />
      </div>
      <div className="absolute bottom-12 left-10 opacity-20 pointer-events-none">
        <FluffyCloud size={140} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-pastel-gold" />
            <span>Hasni's Milestones</span>
            <Sparkles className="w-3.5 h-3.5 text-pastel-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Our 1st Year Together – Month by Month
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-slate-300 font-light">
            "Every milestone, every cuddle, and every precious moment captured forever."
          </p>
        </div>

        {/* Horizontal Month Navigation Pill Bar */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar px-2">
          {milestones.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMonth(m.month)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-2xl font-serif text-xs md:text-sm transition-all duration-300 flex items-center gap-1.5 ${selectedMonth === m.month
                ? 'bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 shadow-soft-glow font-bold scale-105 border border-pastel-gold'
                : 'glass-card bg-slate-900/70 hover:bg-slate-800 text-slate-300 hover:text-pastel-gold border border-slate-700/60'
                }`}
            >
              <span className="w-2 h-2 rounded-full bg-pastel-gold inline-block" />
              <span>{m.monthLabel}</span>
            </button>
          ))}
        </div>

        {/* Featured Month Milestone Spotlight Card */}
        <div className="relative rounded-3xl glass-card bg-slate-900/80 p-6 sm:p-10 shadow-luxury border border-pastel-gold/30 mb-12">
          {/* Prev/Next Buttons */}
          <button
            onClick={handlePrev}
            aria-label="Previous month"
            className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 shadow-lg text-pastel-gold hover:text-white hover:scale-110 flex items-center justify-center transition-all z-20 border border-pastel-gold/40"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next month"
            className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 shadow-lg text-pastel-gold hover:text-white hover:scale-110 flex items-center justify-center transition-all z-20 border border-pastel-gold/40"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Photo Card */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden bg-slate-800 shadow-md border-2 border-pastel-gold/40 group">
                {activeMilestone.image ? (
                  <div className="relative w-full h-full">
                    <img
                      src={activeMilestone.image}
                      alt={activeMilestone.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => onUploadPhoto(`milestone_${activeMilestone.id}`, activeMilestone.title)}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs font-medium backdrop-blur-sm transition-all flex items-center gap-1.5"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      Change Photo
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => onUploadPhoto(`milestone_${activeMilestone.id}`, activeMilestone.title)}
                    className="w-full h-full flex flex-col items-center justify-center p-6 text-center cursor-pointer bg-gradient-to-b from-[#122340] to-[#0A1424] border-2 border-dashed border-pastel-gold/30 hover:border-pastel-gold transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-slate-800/80 shadow-sm flex items-center justify-center text-pastel-gold mb-3 group-hover:scale-110 transition-all border border-pastel-gold/20">
                      <Camera className="w-7 h-7" />
                    </div>
                    <span className="font-serif text-base font-bold text-white mb-1">
                      {activeMilestone.monthLabel} Photo
                    </span>
                    <p className="text-xs text-slate-300 mb-3">
                      Click to upload photo for this milestone
                    </p>
                    <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold text-xs shadow-sm hover:scale-105 transition-all">
                      Upload Picture
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Milestone Details */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold text-pastel-gold mb-2">
                <span className="px-2.5 py-1 rounded-full bg-pastel-gold/20 text-pastel-gold font-serif uppercase tracking-wider border border-pastel-gold/30">
                  {activeMilestone.monthLabel}
                </span>
                <span className="flex items-center gap-1 text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-pastel-gold" />
                  {activeMilestone.date}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                {activeMilestone.title}
              </h3>

              <div className="inline-block p-3 rounded-2xl bg-slate-800/70 border border-pastel-blue-400/20 mb-4">
                <p className="text-sm font-semibold text-pastel-blue-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-pastel-gold" />
                  <span>Highlight: {activeMilestone.highlight}</span>
                </p>
              </div>

              <p className="font-serif italic text-base sm:text-lg text-slate-300 leading-relaxed font-light mb-6">
                "{activeMilestone.caption}"
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onUploadPhoto(`milestone_${activeMilestone.id}`, activeMilestone.title)}
                  className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold shadow-sm transition-all flex items-center gap-2"
                >
                  <Camera className="w-4 h-4 text-pastel-gold" />
                  <span>{activeMilestone.image ? 'Replace Photo' : 'Upload Milestone Photo'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 12 Months Scrapbook Quick Grid */}
        <div className="mt-14">
          <h4 className="font-serif text-xl font-bold text-white text-center mb-8 flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-pastel-gold fill-pastel-gold" />
            <span>Hasni's Complete 12-Month Album</span>
            <Heart className="w-4 h-4 text-pastel-gold fill-pastel-gold" />
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {milestones.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMonth(m.month)}
                className={`group relative rounded-2xl p-3 bg-slate-900/80 shadow-md border transition-all duration-300 cursor-pointer flex flex-col items-center text-center ${selectedMonth === m.month
                  ? 'ring-2 ring-pastel-gold border-pastel-gold shadow-gold-glow'
                  : 'border-slate-800 hover:border-pastel-gold/40 hover:shadow-md'
                  }`}
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-800 mb-2 relative">
                  {m.image ? (
                    <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#142646] to-[#0A1424] text-pastel-gold">
                      <Camera className="w-6 h-6 opacity-70 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] mt-1 text-slate-400">Photo</span>
                    </div>
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-black/70 text-pastel-gold text-[9px] px-1.5 py-0.5 rounded-full font-bold border border-pastel-gold/30">
                    M{m.month < 10 ? `0${m.month}` : m.month}
                  </span>
                </div>

                <span className="font-serif text-xs font-semibold text-slate-200 line-clamp-1 group-hover:text-pastel-gold transition-colors">
                  {m.title}
                </span>
                <span className="text-[10px] text-slate-400">{m.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
