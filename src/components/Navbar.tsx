import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { LOGO_DRAC } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../types';

interface NavbarProps {
  onOpenQuote: () => void;
  onOpenCart: () => void;
  cartCount: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const LANGUAGES: { code: Language; label: string; nativeTitle: string }[] = [
  { code: 'ca', label: 'CA', nativeTitle: 'Català' },
  { code: 'es', label: 'ES', nativeTitle: 'Español' },
  { code: 'en', label: 'EN', nativeTitle: 'English' },
  { code: 'fr', label: 'FR', nativeTitle: 'Français' },
  { code: 'it', label: 'IT', nativeTitle: 'Italiano' },
  { code: 'ja', label: 'JA', nativeTitle: '日本語' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuote,
  onOpenCart,
  cartCount,
  activeSection,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { id: 'inici', label: t.nav.inici },
    { id: 'serveis', label: t.nav.serveis },
    { id: 'quisom', label: t.nav.quisom },
    { id: 'blog', label: t.nav.blog },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'contacte', label: t.nav.contacte },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B192C]/95 backdrop-blur-md border-b border-[#C6933A]/30">
      {/* Subtle 3px Catalan Senyera architectural hairline */}
      <div className="senyera-hairline w-full" aria-hidden="true" />

      {/* Top Row: Left = Languages (+ mobile menu), Center = Ratafina Logo, Right = Cart & CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-16 lg:h-[76px] gap-2 sm:gap-4">
          
          {/* Left Zone: Golden 3-Line Mobile Menu Toggle (< lg) & 6-Language Switcher */}
          <div className="justify-self-start flex items-center gap-2 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 text-[#E4BE67] hover:text-[#F5D98B] rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BE67] cursor-pointer transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div
              className="hidden sm:flex items-center border border-[#C6933A]/35 rounded-sm p-0.5 bg-[#07111D]"
              role="group"
              aria-label="Language selector"
            >
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  title={l.nativeTitle}
                  aria-label={l.nativeTitle}
                  className={`px-1.5 lg:px-2 py-1 text-[11px] font-mono font-medium tracking-wider rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                    lang === l.code
                      ? 'bg-[#C6933A] text-[#07111D] font-semibold'
                      : 'text-[#A8B8CA] hover:text-[#FAF9F6]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center Zone: Ratafina Logo Lockup (Transparent Gold Dragon R + Matched Gold Typography) */}
          <button
            onClick={() => handleNavClick('inici')}
            className="justify-self-center flex items-center gap-2.5 sm:gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BE67] rounded-sm py-1 cursor-pointer shrink-0"
          >
            <div className="h-10 w-auto sm:h-11 lg:h-12 flex items-center justify-center shrink-0">
              <img
                src={LOGO_DRAC}
                alt="Ratafina de Can Mariana"
                className="h-full w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-col justify-center h-10 sm:h-11 lg:h-12 select-none">
              <span className="font-brand text-xl sm:text-2xl lg:text-[26px] font-bold tracking-[0.2em] text-[#E4BE67] group-hover:text-[#F5D98B] transition-colors uppercase leading-[0.95] whitespace-nowrap">
                RATAFINA
              </span>
              <span className="font-brand text-[9.5px] sm:text-[10.5px] lg:text-[11.5px] tracking-[0.29em] font-semibold text-[#C6933A] uppercase leading-none mt-1.5 whitespace-nowrap">
                DE CAN MARIANA
              </span>
            </div>
          </button>

          {/* Right Zone: Order Bag + Primary CTA */}
          <div className="justify-self-end flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#FAF9F6] hover:text-[#E4BE67] border border-[#C6933A]/35 hover:border-[#E4BE67] rounded-sm bg-[#07111D] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BE67]"
              aria-label={t.nav.cartLabel}
            >
              <ShoppingBag className="w-4 h-4 text-[#C6933A]" />
              <span className="hidden xl:inline">{t.nav.cartLabel}</span>
              {cartCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-[#9B1D22] text-[#FAF9F6] text-[10px] font-mono font-semibold rounded-xs tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenQuote}
              className="hidden md:inline-flex items-center justify-center gap-1.5 px-3.5 lg:px-4 py-2 text-xs font-semibold text-[#07111D] bg-[#E4BE67] hover:bg-[#F5D98B] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              <span>{t.nav.quoteCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Second Tier (Desktop lg+): Centered Navigation Links */}
      <div className="hidden lg:block border-t border-[#C6933A]/20 bg-[#07111D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Main navigation"
            className="flex items-center justify-center gap-8 xl:gap-10 h-10 text-xs font-mono uppercase tracking-[0.14em] text-[#A8B8CA]"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`h-full flex items-center transition-colors relative whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BE67] ${
                  activeSection === item.id
                    ? 'text-[#E4BE67] font-semibold'
                    : 'text-[#A8B8CA] hover:text-[#FAF9F6]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E4BE67]" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Dropdown (< lg) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B192C] border-t border-[#C6933A]/25 border-b border-[#C6933A]/35 px-4 pt-3 pb-6 space-y-4">
          {/* Mobile Language Switcher (< sm) */}
          <div className="flex sm:hidden items-center justify-between pb-3 border-b border-[#C6933A]/20">
            <span className="text-xs font-mono tracking-wider text-[#A8B8CA] uppercase">
              Idioma
            </span>
            <div className="flex items-center gap-1 bg-[#07111D] p-1 rounded-sm border border-[#C6933A]/30">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  title={l.nativeTitle}
                  aria-label={l.nativeTitle}
                  className={`px-2 py-1 text-xs font-mono font-medium rounded-xs cursor-pointer ${
                    lang === l.code
                      ? 'bg-[#C6933A] text-[#07111D] font-semibold'
                      : 'text-[#A8B8CA] hover:text-[#FAF9F6]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2.5 rounded-sm text-sm font-medium transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#12243B] text-[#E4BE67] font-semibold border-l-2 border-[#E4BE67]'
                    : 'text-[#E1E8F0] hover:bg-[#12243B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#C6933A]/20 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 px-4 text-center font-semibold text-sm rounded-sm bg-[#E4BE67] text-[#07111D] hover:bg-[#F5D98B] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.nav.quoteCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="text-center text-[11px] text-[#A8B8CA] pt-1 font-mono tracking-wider uppercase">
              {t.nav.mobileTagline}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
