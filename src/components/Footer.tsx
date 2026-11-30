import React from 'react';
import { Compass, ShieldAlert } from 'lucide-react';
import { COMPANY_INFO, LOGO_DRAC, APP_RELEASE } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenLegal: (type: 'avis' | 'privacitat' | 'cookies' | 'incoterms') => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#07111D] text-[#A8B8CA]">
      {/* Architectural 3px Catalan Senyera hairline divider */}
      <div className="senyera-hairline w-full" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-12">
        
        {/* MANDATORY STUDENT / ACADEMIC TEST WEBSITE NOTICE */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#0B192C] border border-[#C6933A]/35 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#E4BE67] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="font-mono text-[#E4BE67] font-semibold uppercase tracking-wider block text-xs">
              {t.footer.studentTitle}
            </strong>
            <p className="text-[#CBD5E1]">{t.footer.studentBody}</p>
          </div>
        </div>

        {/* 4-Column Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Column with Transparent Golden Dragon R & Matched Typography */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-auto flex items-center justify-center shrink-0">
                <img
                  src={LOGO_DRAC}
                  alt="Ratafina de Can Mariana"
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center h-14 select-none">
                <span className="font-brand text-2xl font-bold tracking-[0.2em] text-[#E4BE67] uppercase leading-[0.95] whitespace-nowrap">
                  RATAFINA
                </span>
                <span className="font-brand text-[11px] tracking-[0.29em] font-semibold text-[#C6933A] uppercase leading-none mt-1.5 whitespace-nowrap">
                  DE CAN MARIANA
                </span>
              </div>
            </div>
            <p className="text-xs text-[#A8B8CA] leading-relaxed">
              {t.footer.brandDesc}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[#E4BE67] font-mono">
              <Compass className="w-4 h-4 shrink-0" />
              <span>{t.footer.locationLine}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-mono font-semibold text-[#E4BE67] tracking-[0.16em]">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('inici')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.inici}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('serveis')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.serveis}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quisom')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.quisom}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.blog}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.tracking}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contacte')}
                  className="hover:text-[#E4BE67] transition-colors cursor-pointer text-left"
                >
                  {t.nav.contacte}
                </button>
              </li>
            </ul>
          </div>

          {/* Hubs Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-mono font-semibold text-[#E4BE67] tracking-[0.16em]">
              {t.footer.hubsTitle}
            </h4>
            <div className="space-y-3 text-xs text-[#A8B8CA]">
              <div>
                <strong className="text-[#FAF9F6] block font-medium">
                  {t.contact.office1Sub}
                </strong>
                <span>{COMPANY_INFO.centralAddress}</span>
                <span className="block font-mono text-[#7E92AA] mt-0.5 tabular-nums">
                  {COMPANY_INFO.phoneVandellos}
                </span>
              </div>
              <div className="pt-2.5 border-t border-[#C6933A]/20">
                <strong className="text-[#FAF9F6] block font-medium">
                  {t.contact.office2Sub}
                </strong>
                <span>{COMPANY_INFO.portOffice}</span>
                <span className="block font-mono text-[#7E92AA] mt-0.5 tabular-nums">
                  {COMPANY_INFO.phoneBarcelona}
                </span>
              </div>
            </div>
          </div>

          {/* Fictitious Legal Links */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-mono font-semibold text-[#E4BE67] tracking-[0.16em]">
              {t.footer.legalTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenLegal('avis')}
                  className="hover:text-[#E4BE67] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalLinks.avis}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacitat')}
                  className="hover:text-[#E4BE67] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalLinks.privacitat}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  className="hover:text-[#E4BE67] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalLinks.cookies}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('incoterms')}
                  className="hover:text-[#E4BE67] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalLinks.incoterms}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#C6933A]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7E92AA]">
          <div>
            © 2026 {COMPANY_INFO.legalName} · CIF {COMPANY_INFO.cif} · {t.footer.copyright}
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 font-mono text-[11px] tracking-wider uppercase">
            <span className="text-[#C6933A]">{t.footer.bottomOrigin}</span>
            <span aria-hidden="true" className="text-[#C6933A]/40">·</span>
            <span className="text-[#A8B8CA] tabular-nums">
              {APP_RELEASE.date} · {APP_RELEASE.version}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
