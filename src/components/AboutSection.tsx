import React from 'react';
import { Sun, Ship, Leaf } from 'lucide-react';
import { ABOUT_IMAGE, LOGO_DRAC } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const pillarIcons = [Leaf, Sun, Ship];

  return (
    <section
      id="quisom"
      className="py-20 bg-[#FAF9F6] text-[#0B192C] scroll-mt-32 border-b border-[#D4DCE4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Column: Catalan Territory & Heraldic Navy Crest Plaque */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="bg-[#F1F3F5] border border-[#CBD5E1] rounded-sm p-4 space-y-4">
              <div className="aspect-[4/3] rounded-xs overflow-hidden relative bg-[#07111D] border border-[#CBD5E1]">
                <img
                  src={ABOUT_IMAGE}
                  alt={t.about.imageAlt}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111D]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#FAF9F6]">
                  Vandellòs · Serra de Llaberia · El Baix Camp
                </div>
              </div>

              {/* Heraldic Crest Lockup Plaque */}
              <div className="p-4 bg-[#0B192C] text-[#FAF9F6] rounded-xs border border-[#C6933A]/35 flex items-center gap-4">
                <div className="h-14 w-auto shrink-0 flex items-center justify-center">
                  <img
                    src={LOGO_DRAC}
                    alt="Ratafina de Can Mariana"
                    className="h-full w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="font-brand text-xs font-bold tracking-[0.16em] text-[#E4BE67] uppercase">
                    RATAFINA DE CAN MARIANA
                  </div>
                  <div className="text-[10px] font-mono tracking-[0.14em] text-[#C6933A] uppercase">
                    {t.about.crestSubtitle}
                  </div>
                  <p className="text-[11px] text-[#CBD5E1] leading-snug">
                    {t.about.crestDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#9B1D22]">
              {t.about.kicker}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#0B192C] tracking-tight leading-tight text-balance">
              {t.about.titleLine1}{' '}
              <span className="text-[#9B1D22] italic">{t.about.titleAccent}</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#415368] leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>

            {/* 3 Architectural Pillars Grid with Crisp Hairlines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#CBD5E1] bg-[#F1F3F5]/60 divide-y sm:divide-y-0 sm:divide-x divide-[#CBD5E1]">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] || Leaf;
                return (
                  <div
                    key={idx}
                    className="p-5 space-y-2.5"
                  >
                    <div className="w-8 h-8 rounded-xs bg-[#0B192C] text-[#E4BE67] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-[#0B192C]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#415368] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
