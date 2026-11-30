import React, { useState } from 'react';
import {
  X,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Clock,
  ThermometerSnowflake,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { FORMSPREE_ENDPOINT } from '../data/content';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillServiceTitle?: string;
  onQuoteGenerated: (details: string) => void;
}

const DEST_BASE_RATES = [290, 290, 340, 540, 680, 620];

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  prefillServiceTitle,
  onQuoteGenerated,
}) => {
  const { lang, t } = useLanguage();
  const [originIdx, setOriginIdx] = useState(0);
  const [destIdx, setDestIdx] = useState(4); // Tokyo default
  const [volumPalets, setVolumPalets] = useState<number>(2);
  const [incoterm, setIncoterm] = useState('CIF');

  const [nom, setNom] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [correu, setCorreu] = useState('');
  const [errors, setErrors] = useState<{ nom?: string; empresa?: string; correu?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<{
    id: string;
    summary: string;
  } | null>(null);

  if (!isOpen) return null;

  const origen = t.quote.origins[originIdx] || t.quote.origins[0];
  const destinacio = t.quote.dests[destIdx] || t.quote.dests[0];
  const baseCostPerPallet = DEST_BASE_RATES[destIdx] ?? 320;
  const reeferCost = 180 * volumPalets;
  const insuranceAndCustoms = incoterm === 'DDP' ? 420 : incoterm === 'CIF' ? 240 : 120;
  const totalEstimatedCost = baseCostPerPallet * volumPalets + reeferCost + insuranceAndCustoms;
  const bottlesCount = volumPalets * 540;
  const isLandEU = destIdx <= 1;

  const numberLocaleMap: Record<string, string> = {
    ca: 'ca-ES',
    es: 'es-ES',
    en: 'en-GB',
    fr: 'fr-FR',
    it: 'it-IT',
    ja: 'ja-JP',
  };
  const numberLocale = numberLocaleMap[lang] || 'ca-ES';

  const validateContact = () => {
    const errs: { nom?: string; empresa?: string; correu?: string } = {};
    if (!nom.trim()) errs.nom = t.contact.errName;
    if (!empresa.trim()) errs.empresa = t.contact.errCompany;
    if (!correu.trim()) {
      errs.correu = t.contact.errEmailReq;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correu)) {
      errs.correu = t.contact.errEmailFmt;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleConfirmQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const reeferTag = `${t.quote.reeferTitle} (${t.quote.reeferIncluded})`;
    const serviceNote = prefillServiceTitle ? ` [${prefillServiceTitle}]` : '';
    const summary = `${t.quote.title}${serviceNote}: ${volumPalets} ${t.quote.palletsUnit} (${bottlesCount} ${t.quote.bottlesUnit}) · ${origen} -> ${destinacio} · Incoterm ${incoterm} · ${reeferTag} · ~${totalEstimatedCost} €`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'Sol·licitud de Pressupost / Cotització',
          serveiSeleccionat: prefillServiceTitle || 'General',
          origen,
          destinacio,
          volumPalets,
          ampollesEstimades: bottlesCount,
          incoterm,
          cadenaFred: reeferTag,
          transitEstimat: isLandEU ? t.quote.transitEU : t.quote.transitSea,
          pressupostEstimatEUR: totalEstimatedCost,
          nom: nom.trim(),
          empresa: empresa.trim(),
          email: correu.trim(),
          _replyto: correu.trim(),
          _subject: `[Ratafina Can Mariana] Sol·licitud de pressupost — ${empresa.trim()} (${incoterm})`,
          resumOperacio: summary,
          idioma: lang,
        }),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => null);
        const msg =
          errPayload?.errors?.[0]?.message ||
          'No s’ha pogut trametre la sol·licitud de pressupost. Torna-ho a provar.';
        throw new Error(msg);
      }

      setSubmittedQuote({
        id: `COT-${Math.floor(100000 + Math.random() * 900000)}`,
        summary,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Error de connexió en enviar el pressupost. Torna-ho a provar.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setSubmittedQuote(null);
    setSubmitError(null);
    setErrors({});
    onClose();
  };

  const handlePassToContactForm = () => {
    if (!submittedQuote) return;
    const summary = submittedQuote.summary;
    setSubmittedQuote(null);
    onQuoteGenerated(summary);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#FAF9F6] border border-[#0B192C] rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[92vh] overflow-y-auto text-[#0B192C] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#D4DCE4] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#0B192C] text-[#E4BE67] flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-semibold text-[#0B192C]">
                {t.quote.title}
              </h3>
              <p className="text-xs text-[#5C6F84]">{t.quote.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="p-1.5 rounded-xs text-[#415368] hover:text-[#0B192C] transition-colors cursor-pointer"
            aria-label={t.catalog.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedQuote ? (
          <div className="space-y-6 text-center py-6 animate-fade-in">
            <div className="w-16 h-16 rounded-sm bg-emerald-900/10 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-800/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-[#9B1D22] uppercase tracking-widest font-semibold">
                {t.contact.successTag}: {submittedQuote.id}
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C]">
                {t.contact.successTitle}
              </h4>
              <p className="text-sm text-[#415368] max-w-md mx-auto leading-relaxed">
                {t.contact.successBody1}{' '}
                <strong className="text-[#0B192C]">{nom}</strong> ({empresa}).{' '}
                {t.contact.successBody2}{' '}
                <strong className="text-[#9B1D22]">{correu}</strong>.
              </p>
            </div>

            <div className="p-4 bg-[#F1F3F5] rounded-sm border border-[#CBD5E1] text-xs text-left max-w-lg mx-auto text-[#415368] font-mono leading-relaxed">
              {submittedQuote.summary}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handlePassToContactForm}
                className="px-5 py-2.5 text-xs font-medium text-[#0B192C] bg-[#F1F3F5] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-sm transition-colors cursor-pointer"
              >
                {t.contact.formTitle}
              </button>
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer"
              >
                {t.catalog.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form
            action={FORMSPREE_ENDPOINT}
            method="POST"
            onSubmit={handleConfirmQuote}
            className="space-y-5"
            noValidate
          >
            {prefillServiceTitle && (
              <div className="p-3 bg-[#F1F3F5] border border-[#CBD5E1] rounded-sm text-xs text-[#415368]">
                {t.quote.preselected}{' '}
                <strong className="text-[#9B1D22] font-semibold">{prefillServiceTitle}</strong>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-300 text-red-700 rounded-sm text-xs flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Route & Volume Controls */}
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quoteOrigin"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.quote.originLabel}
                  </label>
                  <select
                    id="quoteOrigin"
                    name="origen"
                    value={originIdx}
                    onChange={(e) => setOriginIdx(Number(e.target.value))}
                    className="w-full bg-white border border-[#CBD5E1] rounded-sm px-3 py-2.5 text-[#0B192C] focus:outline-none focus:border-[#0B192C] text-xs sm:text-sm"
                  >
                    {t.quote.origins.map((orig, idx) => (
                      <option key={idx} value={idx}>
                        {orig}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quoteDest"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.quote.destLabel}
                  </label>
                  <select
                    id="quoteDest"
                    name="destinacio"
                    value={destIdx}
                    onChange={(e) => setDestIdx(Number(e.target.value))}
                    className="w-full bg-white border border-[#CBD5E1] rounded-sm px-3 py-2.5 text-[#0B192C] focus:outline-none focus:border-[#0B192C] text-xs sm:text-sm"
                  >
                    {t.quote.dests.map((dest, idx) => (
                      <option key={idx} value={idx}>
                        {dest}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pallets Slider */}
              <div className="p-4 bg-[#F1F3F5] rounded-sm border border-[#CBD5E1] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="quotePallets"
                    className="text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.quote.volumeLabel}
                  </label>
                  <span className="text-xs font-mono font-semibold text-[#9B1D22] tabular-nums">
                    {volumPalets} {t.quote.palletsUnit} ({bottlesCount.toLocaleString(numberLocale)}{' '}
                    {t.quote.bottlesUnit})
                  </span>
                </div>
                <input
                  id="quotePallets"
                  name="volumPalets"
                  type="range"
                  min={1}
                  max={20}
                  value={volumPalets}
                  onChange={(e) => setVolumPalets(parseInt(e.target.value, 10))}
                  className="w-full accent-[#0B192C] h-2 bg-[#CBD5E1] rounded-sm cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#5C6F84]">
                  <span>{t.quote.scale1}</span>
                  <span>{t.quote.scale2}</span>
                  <span>{t.quote.scale3}</span>
                </div>
              </div>

              {/* Incoterm & Mandatory Reefer Guarantee */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quoteIncoterm"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.quote.incotermLabel}
                  </label>
                  <select
                    id="quoteIncoterm"
                    name="incoterm"
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E1] rounded-sm px-3 py-2.5 text-[#0B192C] focus:outline-none focus:border-[#0B192C] text-xs"
                  >
                    {t.quote.incoterms.map((inc) => (
                      <option key={inc.value} value={inc.value}>
                        {inc.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3 p-3.5 bg-[#0B192C] rounded-sm border border-[#0B192C] self-end">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ThermometerSnowflake className="w-4 h-4 text-[#E4BE67] shrink-0" />
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-xs font-semibold text-[#FAF9F6] block truncate">
                        {t.quote.reeferTitle}
                      </span>
                      <span className="text-[11px] text-[#A8B8CA] block">
                        {t.quote.reeferSub}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#E4BE67] shrink-0">
                    {t.quote.reeferIncluded}
                  </span>
                </div>
              </div>
            </div>

            {/* Summary Ledger */}
            <div className="p-4 bg-[#0B192C] text-[#FAF9F6] rounded-sm border border-[#1E3654] space-y-3">
              <div className="flex items-center justify-between text-xs text-[#A8B8CA]">
                <span>{t.quote.transitLabel}</span>
                <span className="text-[#FAF9F6] font-mono font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E4BE67]" />
                  {isLandEU ? t.quote.transitEU : t.quote.transitSea}
                </span>
              </div>

              <div className="flex items-baseline justify-between border-t border-[#C6933A]/25 pt-3">
                <div>
                  <span className="text-xs text-[#CBD5E1] block">{t.quote.costLabel}</span>
                  <span className="text-[11px] text-[#7E92AA]">{t.quote.costNote}</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-mono font-semibold text-[#E4BE67] tabular-nums">
                    ~{totalEstimatedCost.toLocaleString(numberLocale)} €
                  </span>
                  <span className="text-[11px] font-mono text-[#A8B8CA] block tabular-nums">
                    (~{(totalEstimatedCost / bottlesCount).toFixed(2)} € {t.quote.perBottle})
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact Details for Formspree Quote Submission */}
            <div className="pt-2 border-t border-[#D4DCE4] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="quoteNom"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.contact.nameLabel} <span className="text-[#9B1D22]">*</span>
                  </label>
                  <input
                    id="quoteNom"
                    name="nom"
                    type="text"
                    placeholder={t.contact.namePlaceholder}
                    value={nom}
                    onChange={(e) => {
                      setNom(e.target.value);
                      if (errors.nom) setErrors({ ...errors, nom: undefined });
                    }}
                    className={`w-full bg-white border rounded-sm px-3 py-2 text-xs sm:text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                      errors.nom
                        ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                        : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                    }`}
                  />
                  {errors.nom && (
                    <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.nom}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="quoteEmpresa"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.contact.companyLabel} <span className="text-[#9B1D22]">*</span>
                  </label>
                  <input
                    id="quoteEmpresa"
                    name="empresa"
                    type="text"
                    placeholder={t.contact.companyPlaceholder}
                    value={empresa}
                    onChange={(e) => {
                      setEmpresa(e.target.value);
                      if (errors.empresa) setErrors({ ...errors, empresa: undefined });
                    }}
                    className={`w-full bg-white border rounded-sm px-3 py-2 text-xs sm:text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                      errors.empresa
                        ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                        : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                    }`}
                  />
                  {errors.empresa && (
                    <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.empresa}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="quoteCorreu"
                  className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                >
                  {t.contact.emailLabel} <span className="text-[#9B1D22]">*</span>
                </label>
                <input
                  id="quoteCorreu"
                  name="email"
                  type="email"
                  placeholder={t.contact.emailPlaceholder}
                  value={correu}
                  onChange={(e) => {
                    setCorreu(e.target.value);
                    if (errors.correu) setErrors({ ...errors, correu: undefined });
                  }}
                  className={`w-full bg-white border rounded-sm px-3 py-2 text-xs sm:text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                    errors.correu
                      ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                      : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                  }`}
                />
                {errors.correu && (
                  <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{errors.correu}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#D4DCE4]">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2.5 text-xs font-medium text-[#0B192C] bg-[#F1F3F5] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-sm cursor-pointer"
              >
                {t.quote.cancelBtn}
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] disabled:opacity-60 rounded-sm flex items-center gap-2 cursor-pointer transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#E4BE67]" />
                    <span>{t.quote.generatingBtn}</span>
                  </>
                ) : (
                  <>
                    <span>{t.quote.submitBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E4BE67]" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
