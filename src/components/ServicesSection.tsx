import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, ShoppingBag, Check, X, ZoomIn, Info } from 'lucide-react';
import { CAIXA_FUSTA_IMAGE } from '../data/content';
import { CatalogItem, ServiceItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ServicesSectionProps {
  onOpenQuote: (prefillData?: { serviceTitle?: string }) => void;
  onAddToCart: (item: CatalogItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenQuote,
  onAddToCart,
}) => {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [zoomArtwork, setZoomArtwork] = useState<{ src: string; title: string; subtitle: string } | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddClick = (prod: CatalogItem) => {
    onAddToCart(prod);
    setAddedId(prod.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div id="serveis" className="scroll-mt-32">
      
      {/* PART I: MINERAL MIST COOL-GRAY — ARCHITECTURAL B2B & GOURMET CATALOG */}
      <section className="py-20 bg-[#F1F3F5] text-[#0B192C] border-b border-[#D4DCE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#CBD5E1]">
            <div className="space-y-2.5 max-w-2xl">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#9B1D22]">
                {t.catalog.kicker}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#0B192C] tracking-tight leading-tight text-balance">
                {t.catalog.title}
              </h2>
              <p className="text-base text-[#415368] leading-relaxed">
                {t.catalog.subtitle}
              </p>
            </div>

            <div className="text-xs text-[#415368] space-y-1 md:text-right shrink-0">
              <div className="font-medium">{t.catalog.b2bNote}</div>
              <button
                onClick={() => onOpenQuote({ serviceTitle: t.catalog.requestPriceList })}
                className="font-mono font-semibold text-[#9B1D22] hover:text-[#0B192C] underline underline-offset-4 cursor-pointer transition-colors"
              >
                {t.catalog.requestPriceList}
              </button>
            </div>
          </div>

          {/* 3 Sharp Architectural Product Gallery Columns */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.catalog.items.map((prod) => (
              <article
                key={prod.id}
                className="bg-[#FAF9F6] border border-[#CBD5E1] hover:border-[#0B192C] rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-200 group"
              >
                <div>
                  {/* Deep Midnight Studio Pedestal Frame */}
                  <div className="aspect-[3/4] bg-[#07111D] relative overflow-hidden flex items-center justify-center border-b border-[#CBD5E1]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className={`w-auto h-auto max-w-full max-h-full object-contain transition-transform duration-500 ${
                        prod.image === CAIXA_FUSTA_IMAGE
                          ? '[clip-path:inset(1.5%)] scale-[1.06] group-hover:scale-[1.10]'
                          : 'scale-100 group-hover:scale-[1.04]'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <button
                      onClick={() =>
                        setZoomArtwork({
                          src: prod.labelArt || prod.image,
                          title: prod.name,
                          subtitle: prod.edition,
                        })
                      }
                      className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-xs bg-[#0B192C]/90 text-[#E4BE67] hover:text-[#FAF9F6] border border-[#C6933A]/45 text-[11px] font-mono font-medium flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>{t.catalog.viewArtBtn}</span>
                    </button>
                  </div>

                  {/* Card Copy — Monospace Metadata & Serif Title */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#9B1D22] font-semibold">
                        {prod.edition} · {prod.alcoholPercent}% vol. · {prod.volume}
                      </div>
                      <h3 className="text-2xl font-serif font-semibold text-[#0B192C] leading-snug">
                        {prod.name}
                      </h3>
                      <p className="text-sm text-[#415368] leading-relaxed line-clamp-3">
                        {prod.description}
                      </p>
                    </div>

                    {/* Hairline Spec Ledger */}
                    <div className="pt-3 border-t border-[#D4DCE4] space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#5C6F84]">{t.catalog.agingLabel}</span>
                        <span className="text-[#0B192C] font-medium text-right">{prod.aging}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#5C6F84]">{t.catalog.botanicalsLabel}</span>
                        <span className="text-[#0B192C] font-mono font-medium tabular-nums">
                          {prod.herbsCount} {t.catalog.herbsUnit}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 pt-2 border-t border-[#D4DCE4]">
                        <span className="text-[#5C6F84] font-medium">{t.catalog.b2bPriceLabel}</span>
                        <span className="text-[#9B1D22] font-mono font-semibold tabular-nums">{prod.priceB2B}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="flex-1 py-2.5 px-3 text-xs font-semibold text-[#0B192C] bg-[#F1F3F5] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-sm transition-colors cursor-pointer"
                  >
                    {t.catalog.tastingSheetBtn}
                  </button>
                  <button
                    onClick={() => handleAddClick(prod)}
                    className={`flex-1 py-2.5 px-3 text-xs font-semibold rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      addedId === prod.id
                        ? 'bg-emerald-800 text-white'
                        : 'bg-[#0B192C] hover:bg-[#9B1D22] text-[#FAF9F6]'
                    }`}
                  >
                    {addedId === prod.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.catalog.addedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 text-[#E4BE67]" />
                        <span>{t.catalog.addToCartBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* PART II: DEEP MARITIME NAVY — HORIZONTAL ARCHITECTURAL ROWS FOR 3 LOGISTICS SERVICES */}
      <section className="py-20 bg-[#0B192C] text-[#FAF9F6] border-b border-[#C6933A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-2.5 max-w-2xl pb-10 border-b border-[#C6933A]/25">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#E4BE67]">
              {t.services.kicker}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#FAF9F6] tracking-tight leading-tight text-balance">
              {t.services.title}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          {/* 3 Asymmetric Horizontal Architectural Editorial Rows */}
          <div className="divide-y divide-[#C6933A]/20">
            {t.services.items.map((service) => (
              <div
                key={service.id}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
              >
                {/* Columns 1–4: Crisp Framed Photography */}
                <div className="lg:col-span-4">
                  <div className="aspect-[16/10] bg-[#07111D] rounded-sm overflow-hidden border border-[#C6933A]/30 relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Columns 5–9: Technical Number, Internal Ref, Definition & Trade Features */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
                    <span className="text-[#E4BE67] font-semibold tracking-[0.14em] tabular-nums">
                      {service.number}. {t.services.servicePrefix}
                    </span>
                    <span aria-hidden="true" className="text-[#C6933A]/40">/</span>
                    <span className="text-[#FAF9F6] font-medium tracking-wider">
                      {t.services.techRefLabel}: {service.technicalRef}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-[#A8B8CA] uppercase tracking-wider border-l-2 border-[#C6933A] pl-2.5">
                    {t.services.customsLabel}: <span className="text-[#E4BE67]">{service.customsCode}</span> · {service.badge}
                  </div>

                  <h3 className="text-2xl sm:text-[1.7rem] font-serif font-semibold text-[#FAF9F6] leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="pt-2 space-y-2">
                    <div className="text-[11px] uppercase font-mono tracking-[0.14em] text-[#C6933A]">
                      {t.services.highlightsLabel}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E4BE67] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Columns 10–12: Full Technical Spec Ledger & Actions */}
                <div className="lg:col-span-3 bg-[#12243B] border border-[#C6933A]/25 rounded-sm p-5 space-y-5">
                  <div className="space-y-3 text-xs">
                    {service.specs.map((sp, idx) => (
                      <div key={idx} className="border-b border-[#C6933A]/15 pb-2 last:border-b-0 last:pb-0">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#A8B8CA]">
                          {sp.label}
                        </div>
                        <div className="font-mono font-medium text-[#FAF9F6] mt-0.5 tabular-nums">
                          {sp.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#C6933A]/20">
                    <button
                      onClick={() => onOpenQuote({ serviceTitle: `${service.technicalRef} — ${service.title}` })}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-[#07111D] bg-[#E4BE67] hover:bg-[#F5D98B] rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{t.services.quoteBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setSelectedService(service)}
                      className="w-full py-2.5 px-3 text-xs font-medium text-[#FAF9F6] hover:text-[#E4BE67] bg-[#0B192C] border border-[#C6933A]/35 rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-[#C6933A]" />
                      <span>{t.services.detailsBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* MODAL 1: Product Tasting Sheet (Daylight Alabaster Dialog) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FAF9F6] border border-[#0B192C] rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-[#0B192C] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#D4DCE4] pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#9B1D22] font-semibold">
                  {selectedProduct.edition}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C] mt-1">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-xs text-[#415368] hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="aspect-[3/4] rounded-xs overflow-hidden bg-[#07111D] border border-[#CBD5E1] flex items-center justify-center">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className={`w-auto h-auto max-w-full max-h-full object-contain ${
                    selectedProduct.image === CAIXA_FUSTA_IMAGE ? '[clip-path:inset(1.5%)] scale-[1.06]' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 text-sm text-[#415368]">
                <p className="leading-relaxed">{selectedProduct.description}</p>
                <div className="p-4 bg-[#F1F3F5] rounded-sm border border-[#D4DCE4] text-xs space-y-2">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5C6F84]">{t.catalog.originLabel}</span>
                    <span className="text-[#0B192C] font-medium text-right">{selectedProduct.origin}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5C6F84]">{t.catalog.agingLabel}</span>
                    <span className="text-[#0B192C] font-medium text-right">{selectedProduct.aging}</span>
                  </div>
                  <div className="flex justify-between gap-2 pt-1.5 border-t border-[#D4DCE4]">
                    <span className="text-[#5C6F84]">{t.catalog.abvLabel}</span>
                    <span className="text-[#9B1D22] font-mono font-semibold tabular-nums">{selectedProduct.alcoholPercent}% vol.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#9B1D22] font-semibold">
                {t.catalog.tastingModalHeading}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {selectedProduct.tastingNotes.map((note, idx) => (
                  <div key={idx} className="p-3 bg-[#F1F3F5] rounded-xs border border-[#D4DCE4] text-xs text-[#0B192C]">
                    {note}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#D4DCE4] text-xs">
              <div>
                <h4 className="font-mono uppercase tracking-wider text-[#0B192C] mb-1.5 font-semibold">
                  {t.catalog.botanicalsHeading}
                </h4>
                <p className="text-[#415368] leading-relaxed">
                  {selectedProduct.botanicals.join(' · ')}
                </p>
              </div>
              <div>
                <h4 className="font-mono uppercase tracking-wider text-[#0B192C] mb-1.5 font-semibold">
                  {t.catalog.pairingHeading}
                </h4>
                <p className="text-[#415368] leading-relaxed">
                  {selectedProduct.pairing.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D4DCE4]">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-4 py-2 text-xs font-medium text-[#0B192C] bg-[#F1F3F5] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-sm cursor-pointer"
              >
                {t.catalog.closeBtn}
              </button>
              <button
                onClick={() => {
                  const name = selectedProduct.name;
                  setSelectedProduct(null);
                  onOpenQuote({ serviceTitle: name });
                }}
                className="px-5 py-2 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm cursor-pointer transition-colors"
              >
                {t.catalog.requestSampleBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Artwork / Label Zoom */}
      {zoomArtwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/85 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0B192C] border border-[#C6933A]/50 rounded-sm max-w-lg w-full p-6 space-y-4 text-[#FAF9F6] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C6933A]/25 pb-3">
              <div>
                <h3 className="text-lg font-serif font-semibold text-[#FAF9F6]">{zoomArtwork.title}</h3>
                <p className="text-xs font-mono text-[#E4BE67]">{zoomArtwork.subtitle}</p>
              </div>
              <button
                onClick={() => setZoomArtwork(null)}
                className="p-1.5 rounded-xs text-[#A8B8CA] hover:text-[#FAF9F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[2/3] max-h-[65vh] mx-auto rounded-xs overflow-hidden bg-[#07111D] flex items-center justify-center border border-[#C6933A]/30">
              <img
                src={zoomArtwork.src}
                alt={zoomArtwork.title}
                className={`w-auto h-auto max-w-full max-h-full object-contain ${
                  zoomArtwork.src === CAIXA_FUSTA_IMAGE ? '[clip-path:inset(1.5%)] scale-[1.05]' : ''
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Service Operational Details (Daylight Alabaster Dialog) */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FAF9F6] border border-[#0B192C] rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-[#0B192C] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#D4DCE4] pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#9B1D22] font-semibold">
                  {selectedService.number}. {t.services.servicePrefix} · {selectedService.technicalRef}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C] mt-1">
                  {selectedService.title}
                </h3>
                <div className="text-[11px] font-mono text-[#415368] mt-1">
                  {t.services.customsLabel}: <strong className="text-[#0B192C]">{selectedService.customsCode}</strong>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded-xs text-[#415368] hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#415368] leading-relaxed">{selectedService.fullDesc}</p>

            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#9B1D22] font-semibold">
                {t.services.modalReqsTitle}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#0B192C]">
                {selectedService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B1D22] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#F1F3F5] rounded-sm border border-[#D4DCE4] space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#5C6F84] font-semibold">
                {t.services.modalSpecsTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {selectedService.specs.map((sp, idx) => (
                  <div key={idx} className="border-b border-[#D4DCE4] pb-1.5">
                    <span className="text-[#5C6F84] block">{sp.label}</span>
                    <span className="text-[#0B192C] font-mono font-semibold tabular-nums">{sp.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D4DCE4]">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 text-xs font-medium text-[#0B192C] bg-[#F1F3F5] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-sm cursor-pointer"
              >
                {t.catalog.closeBtn}
              </button>
              <button
                onClick={() => {
                  const title = `${selectedService.technicalRef} — ${selectedService.title}`;
                  setSelectedService(null);
                  onOpenQuote({ serviceTitle: title });
                }}
                className="px-5 py-2 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>{t.services.requestOpBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
