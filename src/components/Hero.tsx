import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, ThermometerSnowflake, Eye, X } from 'lucide-react';
import {
  GRAN_RESERVA_DRAC_IMAGE,
  TRADICIO_CLASSICA_IMAGE,
  ETIQUETA_HERALDICA_DRAC,
  ETIQUETA_VINTAGE,
  LOGO_DRAC,
} from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onOpenQuote: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onExploreServices }) => {
  const { t } = useLanguage();
  const [activeBottle, setActiveBottle] = useState<'drac' | 'tradicio'>('drac');
  const [showLabelModal, setShowLabelModal] = useState(false);

  const currentPhoto = activeBottle === 'drac' ? GRAN_RESERVA_DRAC_IMAGE : TRADICIO_CLASSICA_IMAGE;
  const currentLabelArt = activeBottle === 'drac' ? ETIQUETA_HERALDICA_DRAC : ETIQUETA_VINTAGE;

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] text-[#0B192C] pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-[#D4DCE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Daylight Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Crisp Daylight Typography, Value Proposition & Dual CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Unboxed Architectural Monospace Metadata Kicker */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono tracking-[0.16em] uppercase text-[#9B1D22] font-medium">
              <span>{t.hero.originKicker}</span>
              <span aria-hidden="true" className="text-[#8B9BB0]">/</span>
              <span className="text-[#4E6178]">{t.hero.heritageLine}</span>
            </div>

            {/* Monumental Editorial Display Headline (Cormorant Garamond) */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-semibold tracking-tight text-[#0B192C] leading-[1.08] text-balance">
              {t.hero.headlinePrefix}{' '}
              <span className="text-[#9B1D22] italic font-medium">
                {t.hero.headlineAccent}
              </span>{' '}
              {t.hero.headlineSuffix}
            </h1>

            {/* Gourmet & International Maritime Subtitle */}
            <p className="text-base sm:text-lg text-[#415368] leading-relaxed max-w-2xl font-normal">
              {t.hero.subtitle}
            </p>

            {/* Architectural Sharp-Edge CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#E4BE67]" />
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0B192C] hover:text-[#9B1D22] bg-[#F1F3F5] border border-[#CBD5E1] hover:border-[#0B192C] rounded-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ChevronDown className="w-4 h-4 text-[#0B192C]" />
              </button>
            </div>

            {/* Clean Hairline Trust Verification Row */}
            <div className="pt-5 border-t border-[#D4DCE4] flex flex-wrap items-center gap-x-8 gap-y-2.5 text-xs text-[#415368]">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9B1D22] shrink-0" />
                <span>{t.hero.trust1}</span>
              </span>
              <span className="flex items-center gap-2">
                <ThermometerSnowflake className="w-4 h-4 text-[#0B192C] shrink-0" />
                <span>{t.hero.trust2}</span>
              </span>
            </div>

          </div>

          {/* Right Column: Deep Maritime Navy Gallery Frame Showcase */}
          <div className="lg:col-span-5">
            <div className="bg-[#0B192C] border border-[#1E3654] rounded-sm p-5 sm:p-6 space-y-4 shadow-xl">
              
              {/* Top Bar: Monospace Archive Label + Sharp Segmented Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C6933A]/25">
                <span className="text-[11px] font-mono font-medium uppercase tracking-[0.16em] text-[#E4BE67]">
                  {t.hero.showcaseTitle}
                </span>
                
                <div className="flex items-center p-0.5 bg-[#07111D] rounded-sm border border-[#C6933A]/30 text-xs font-mono">
                  <button
                    onClick={() => setActiveBottle('drac')}
                    className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer font-medium ${
                      activeBottle === 'drac'
                        ? 'bg-[#E4BE67] text-[#07111D] font-semibold'
                        : 'text-[#A8B8CA] hover:text-[#FAF9F6]'
                    }`}
                  >
                    {t.hero.tabDrac}
                  </button>
                  <button
                    onClick={() => setActiveBottle('tradicio')}
                    className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer font-medium ${
                      activeBottle === 'tradicio'
                        ? 'bg-[#E4BE67] text-[#07111D] font-semibold'
                        : 'text-[#A8B8CA] hover:text-[#FAF9F6]'
                    }`}
                  >
                    {t.hero.tabTradicio}
                  </button>
                </div>
              </div>

              {/* Studio Bottle & Box Pedestal */}
              <div className="relative aspect-[3/4] max-h-[430px] mx-auto rounded-xs overflow-hidden bg-[#07111D] border border-[#C6933A]/25 flex items-center justify-center group">
                <img
                  src={currentPhoto}
                  alt={activeBottle === 'drac' ? t.hero.dracTitle : t.hero.tradicioTitle}
                  className="w-auto h-auto max-w-full max-h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                <button
                  onClick={() => setShowLabelModal(true)}
                  className="absolute top-3 right-3 px-2.5 py-1.5 rounded-xs bg-[#0B192C]/90 text-[#E4BE67] hover:text-[#FAF9F6] border border-[#C6933A]/45 text-[11px] font-mono font-medium flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.hero.viewArt}</span>
                </button>
              </div>

              {/* Caption Strip with Transparent Heraldic Dragon Crest */}
              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#C6933A]/20">
                <div className="space-y-0.5">
                  <div className="text-base font-serif font-semibold text-[#FAF9F6]">
                    {activeBottle === 'drac' ? t.hero.dracTitle : t.hero.tradicioTitle}
                  </div>
                  <div className="text-xs text-[#A8B8CA]">
                    {activeBottle === 'drac' ? t.hero.dracSub : t.hero.tradicioSub}
                  </div>
                </div>
                <div className="h-9 w-auto shrink-0 flex items-center justify-center">
                  <img
                    src={LOGO_DRAC}
                    alt="Can Mariana Crest"
                    className="h-full w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Full-Width 4-Column Architectural Ledger Grid */}
        <div className="mt-14 border-t border-b border-[#D4DCE4] bg-[#F1F3F5]/60 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#D4DCE4]">
          <div className="p-6 space-y-1.5">
            <div className="text-2xl sm:text-3xl font-mono font-semibold text-[#0B192C] tabular-nums tracking-tight">
              {t.hero.metrics.val1}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#9B1D22]">
              {t.hero.metrics.label1}
            </div>
            <p className="text-xs text-[#415368] leading-snug">{t.hero.metrics.desc1}</p>
          </div>

          <div className="p-6 space-y-1.5">
            <div className="text-2xl sm:text-3xl font-mono font-semibold text-[#0B192C] tabular-nums tracking-tight">
              {t.hero.metrics.val2}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#9B1D22]">
              {t.hero.metrics.label2}
            </div>
            <p className="text-xs text-[#415368] leading-snug">{t.hero.metrics.desc2}</p>
          </div>

          <div className="p-6 space-y-1.5">
            <div className="text-2xl sm:text-3xl font-mono font-semibold text-[#0B192C] tabular-nums tracking-tight">
              {t.hero.metrics.val3}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#9B1D22]">
              {t.hero.metrics.label3}
            </div>
            <p className="text-xs text-[#415368] leading-snug">{t.hero.metrics.desc3}</p>
          </div>

          <div className="p-6 space-y-1.5">
            <div className="text-2xl sm:text-3xl font-mono font-semibold text-[#0B192C] tabular-nums tracking-tight">
              {t.hero.metrics.val4}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#9B1D22]">
              {t.hero.metrics.label4}
            </div>
            <p className="text-xs text-[#415368] leading-snug">{t.hero.metrics.desc4}</p>
          </div>
        </div>

      </div>

      {/* Archival Label Modal */}
      {showLabelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/85 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0B192C] border border-[#C6933A]/50 rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C6933A]/25 pb-3">
              <div>
                <h3 className="text-lg font-serif font-semibold text-[#FAF9F6]">
                  {activeBottle === 'drac' ? t.hero.dracTitle : t.hero.tradicioTitle}
                </h3>
                <p className="text-xs font-mono text-[#E4BE67] mt-0.5">{t.hero.footerNote}</p>
              </div>
              <button
                onClick={() => setShowLabelModal(false)}
                className="p-1.5 rounded-xs text-[#A8B8CA] hover:text-[#FAF9F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[2/3] max-h-[65vh] mx-auto rounded-xs overflow-hidden bg-[#07111D] flex items-center justify-center border border-[#C6933A]/30">
              <img
                src={currentLabelArt}
                alt={t.hero.viewArt}
                className="w-auto h-auto max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
