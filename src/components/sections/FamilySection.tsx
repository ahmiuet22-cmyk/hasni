import React from 'react';
import { FamilyMemberMemory } from '../../types';
import { Heart, Sparkles, Camera, Quote } from 'lucide-react';
import { TeddyBear, FluffyCloud } from '../common/SvgIllustrations';

interface FamilySectionProps {
  familyMembers: FamilyMemberMemory[];
  onUploadPhoto: (key: string, title: string) => void;
}

export const FamilySection: React.FC<FamilySectionProps> = ({
  familyMembers,
  onUploadPhoto,
}) => {
  return (
    <section id="family" className="relative py-24 px-4 md:px-8 bg-[#0B1528] overflow-hidden text-white">
      {/* Decorative Cloud */}
      <div className="absolute top-10 right-8 opacity-25 pointer-events-none">
        <FluffyCloud size={160} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-pastel-gold border border-pastel-gold/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>A Very Special Bond</span>
            <Heart className="w-3.5 h-3.5 fill-current" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            The Special Bond - Mamu & Hasni
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-slate-300 leading-relaxed font-light">
            "A nephew is a gift whose worth you cannot measure, except by the love in your heart."
          </p>
        </div>

        {/* Family Cards Collage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="relative rounded-3xl glass-card bg-slate-900/80 p-6 sm:p-8 shadow-md hover:shadow-gold-glow border border-pastel-gold/25 transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 group"
            >
              {/* Member Photo Frame */}
              <div className="relative flex-shrink-0 w-32 h-32 rounded-2xl overflow-hidden bg-slate-800 border-2 border-dashed border-pastel-gold/30 group-hover:border-pastel-gold transition-colors">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <div
                    onClick={() => onUploadPhoto(`family_${member.id}`, `${member.name} Photo`)}
                    className="w-full h-full flex flex-col items-center justify-center p-2 text-center cursor-pointer bg-gradient-to-b from-[#142646] to-[#0A1424]"
                  >
                    <Camera className="w-6 h-6 text-pastel-gold mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] text-slate-400 font-medium">Add Photo</span>
                  </div>
                )}
                <button
                  onClick={() => onUploadPhoto(`family_${member.id}`, `${member.name} Photo`)}
                  className="absolute bottom-1 right-1 p-1 rounded-full bg-slate-900/90 hover:bg-slate-800 text-pastel-gold shadow-sm transition-all border border-pastel-gold/30"
                  title="Upload / Change Photo"
                >
                  <Camera className="w-3 h-3" />
                </button>
              </div>

              {/* Quote & Info */}
              <div className="flex-1 text-center sm:text-left">
                <Quote className="w-6 h-6 text-pastel-gold opacity-60 mb-1 rotate-180 inline-block sm:block" />
                <p className="font-serif italic text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                  "{member.quote}"
                </p>
                <div>
                  <h4 className="font-serif text-base font-bold text-white">{member.name}</h4>
                  <span className="text-xs text-pastel-gold font-medium tracking-wide">
                    {member.relation}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
