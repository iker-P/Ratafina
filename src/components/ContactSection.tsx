import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, FORMSPREE_ENDPOINT } from '../data/content';
import { ContactFormState } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactSectionProps {
  initialService?: string;
}

const LOCALE_MAP: Record<string, string> = {
  ca: 'ca-ES',
  es: 'es-ES',
  en: 'en-GB',
  fr: 'fr-FR',
  it: 'it-IT',
  ja: 'ja-JP',
};

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const { lang, t } = useLanguage();

  const [formData, setFormData] = useState<ContactFormState>({
    nom: '',
    empresa: '',
    correu: '',
    consultaOperativa: initialService
      ? `${t.contact.prefillPrefix}: ${initialService}`
      : '',
    tipusOperacio: t.contact.opTypes[0].value,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<{ id: string; date: string } | null>(null);

  useEffect(() => {
    if (initialService) {
      setSubmittedTicket(null);
      setFormData((prev) => ({
        ...prev,
        consultaOperativa: `${t.contact.prefillPrefix}: ${initialService}`,
      }));
    }
  }, [initialService, t.contact.prefillPrefix]);

  const validate = () => {
    const errs: Partial<Record<keyof ContactFormState, string>> = {};
    if (!formData.nom.trim()) errs.nom = t.contact.errName;
    if (!formData.empresa.trim()) errs.empresa = t.contact.errCompany;
    if (!formData.correu.trim()) {
      errs.correu = t.contact.errEmailReq;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correu)) {
      errs.correu = t.contact.errEmailFmt;
    }
    if (!formData.consultaOperativa.trim() || formData.consultaOperativa.length < 10) {
      errs.consultaOperativa = t.contact.errMsg;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const selectedOpLabel =
    t.contact.opTypes.find((op) => op.value === formData.tipusOperacio)?.label ||
    formData.tipusOperacio;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'Contacte Operatiu',
          tipusOperacio: selectedOpLabel,
          nom: formData.nom.trim(),
          empresa: formData.empresa.trim(),
          email: formData.correu.trim(),
          _replyto: formData.correu.trim(),
          _subject: `[Ratafina Can Mariana] Consulta operativa — ${formData.empresa.trim()}`,
          consultaOperativa: formData.consultaOperativa.trim(),
          idioma: lang,
        }),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => null);
        const msg =
          errPayload?.errors?.[0]?.message ||
          'No s’ha pogut enviar el formulari. Torna-ho a provar en uns instants.';
        throw new Error(msg);
      }

      setSubmittedTicket({
        id: `RTF-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString(LOCALE_MAP[lang] || 'ca-ES', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Error de connexió en trametre la consulta. Torna-ho a provar.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setSubmitError(null);
    setFormData({
      nom: '',
      empresa: '',
      correu: '',
      consultaOperativa: '',
      tipusOperacio: t.contact.opTypes[0].value,
    });
    setErrors({});
  };

  return (
    <section
      id="contacte"
      className="py-20 bg-[#0B192C] text-[#FAF9F6] scroll-mt-32 border-b border-[#C6933A]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5 pb-10 border-b border-[#C6933A]/25">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#E4BE67]">
            {t.contact.kicker}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#FAF9F6] tracking-tight leading-tight text-balance">
            {t.contact.title}
          </h2>
          <p className="text-base text-[#CBD5E1] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Deep Maritime Slate Office Dossiers */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Office 1: Vandellòs, El Baix Camp */}
            <div className="p-6 bg-[#12243B] rounded-sm border border-[#C6933A]/25 space-y-4">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#E4BE67] uppercase tracking-[0.14em]">
                <Building2 className="w-4 h-4" />
                <span>{t.contact.office1Title}</span>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#FAF9F6]">
                {t.contact.office1Sub}
              </h3>

              <div className="space-y-3 text-sm text-[#CBD5E1]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E4BE67] shrink-0 mt-1" />
                  <span>{COMPANY_INFO.centralAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E4BE67] shrink-0" />
                  <a
                    href={`tel:${COMPANY_INFO.phoneVandellos}`}
                    className="hover:text-[#E4BE67] font-mono font-medium tabular-nums transition-colors"
                  >
                    {COMPANY_INFO.phoneVandellos}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E4BE67] shrink-0" />
                  <a
                    href={`mailto:${COMPANY_INFO.emailLogistics}`}
                    className="hover:text-[#E4BE67] font-medium transition-colors"
                  >
                    {COMPANY_INFO.emailLogistics}
                  </a>
                </div>
              </div>
            </div>

            {/* Office 2: ZAL 2 Port de Barcelona */}
            <div className="p-6 bg-[#12243B] rounded-sm border border-[#C6933A]/25 space-y-4">
              <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#E4BE67] uppercase tracking-[0.14em]">
                <Building2 className="w-4 h-4" />
                <span>{t.contact.office2Title}</span>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#FAF9F6]">
                {t.contact.office2Sub}
              </h3>

              <div className="space-y-3 text-sm text-[#CBD5E1]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E4BE67] shrink-0 mt-1" />
                  <span>{COMPANY_INFO.portOffice}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E4BE67] shrink-0" />
                  <a
                    href={`tel:${COMPANY_INFO.phoneBarcelona}`}
                    className="hover:text-[#E4BE67] font-mono font-medium tabular-nums transition-colors"
                  >
                    {COMPANY_INFO.phoneBarcelona}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E4BE67] shrink-0" />
                  <a
                    href={`mailto:${COMPANY_INFO.emailExport}`}
                    className="hover:text-[#E4BE67] font-medium transition-colors"
                  >
                    {COMPANY_INFO.emailExport}
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="p-5 bg-[#07111D] rounded-sm border border-[#C6933A]/20 text-xs text-[#CBD5E1] space-y-2">
              <div className="flex items-center gap-2 text-[#E4BE67] font-mono font-semibold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.contact.hoursTitle}</span>
              </div>
              <p className="font-medium text-[#FAF9F6]">{t.contact.hoursLine1}</p>
              <p className="pt-2 border-t border-[#C6933A]/15 text-[#A8B8CA]">
                {t.contact.hoursLine2}
              </p>
            </div>
          </div>

          {/* Right Column: Crisp Alabaster Operational Inquiry Panel */}
          <div className="lg:col-span-7 bg-[#FAF9F6] text-[#0B192C] p-7 sm:p-10 rounded-sm border border-[#CBD5E1] shadow-2xl">
            {submittedTicket ? (
              <div className="space-y-6 text-center py-6 animate-fade-in">
                <div className="w-16 h-16 rounded-sm bg-emerald-900/10 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-800/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#9B1D22] uppercase tracking-widest font-semibold">
                    {t.contact.successTag}: {submittedTicket.id}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C]">
                    {t.contact.successTitle}
                  </h3>
                  <p className="text-sm text-[#415368] max-w-md mx-auto leading-relaxed">
                    {t.contact.successBody1}{' '}
                    <strong className="text-[#0B192C]">{formData.nom}</strong> ({formData.empresa}).{' '}
                    {t.contact.successBody2}{' '}
                    <strong className="text-[#9B1D22]">{formData.correu}</strong>.
                  </p>
                </div>

                <div className="p-4 bg-[#F1F3F5] rounded-sm border border-[#CBD5E1] text-xs text-left max-w-md mx-auto space-y-2 text-[#415368]">
                  <div className="flex justify-between gap-2">
                    <span>{t.contact.successDateLabel}:</span>
                    <span className="text-[#0B192C] font-mono font-medium">{submittedTicket.date}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>{t.contact.successOpLabel}:</span>
                    <span className="text-[#9B1D22] font-semibold text-right">
                      {selectedOpLabel}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer"
                  >
                    {t.contact.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                action={FORMSPREE_ENDPOINT}
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                <div className="pb-3 border-b border-[#D4DCE4]">
                  <h3 className="text-2xl font-serif font-semibold text-[#0B192C]">
                    {t.contact.formTitle}
                  </h3>
                  <p className="text-xs text-[#5C6F84] mt-1">{t.contact.formSub}</p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-300 text-red-700 rounded-sm text-xs flex items-center gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Operation Type */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="tipusOperacio"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.contact.opTypeLabel}
                  </label>
                  <select
                    id="tipusOperacio"
                    name="tipusOperacio"
                    value={formData.tipusOperacio}
                    onChange={(e) =>
                      setFormData({ ...formData, tipusOperacio: e.target.value })
                    }
                    className="w-full bg-white border border-[#CBD5E1] rounded-sm px-3.5 py-2.5 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B192C] focus:ring-1 focus:ring-[#0B192C] transition-colors"
                  >
                    {t.contact.opTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="nom"
                      className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                    >
                      {t.contact.nameLabel} <span className="text-[#9B1D22]">*</span>
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      placeholder={t.contact.namePlaceholder}
                      value={formData.nom}
                      onChange={(e) => {
                        setFormData({ ...formData, nom: e.target.value });
                        if (errors.nom) setErrors({ ...errors, nom: undefined });
                      }}
                      className={`w-full bg-white border rounded-sm px-3.5 py-2.5 text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                        errors.nom
                          ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                          : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                      }`}
                    />
                    {errors.nom && (
                      <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.nom}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="empresa"
                      className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                    >
                      {t.contact.companyLabel} <span className="text-[#9B1D22]">*</span>
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      placeholder={t.contact.companyPlaceholder}
                      value={formData.empresa}
                      onChange={(e) => {
                        setFormData({ ...formData, empresa: e.target.value });
                        if (errors.empresa) setErrors({ ...errors, empresa: undefined });
                      }}
                      className={`w-full bg-white border rounded-sm px-3.5 py-2.5 text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                        errors.empresa
                          ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                          : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                      }`}
                    />
                    {errors.empresa && (
                      <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.empresa}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="correu"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.contact.emailLabel} <span className="text-[#9B1D22]">*</span>
                  </label>
                  <input
                    type="email"
                    id="correu"
                    name="email"
                    placeholder={t.contact.emailPlaceholder}
                    value={formData.correu}
                    onChange={(e) => {
                      setFormData({ ...formData, correu: e.target.value });
                      if (errors.correu) setErrors({ ...errors, correu: undefined });
                    }}
                    className={`w-full bg-white border rounded-sm px-3.5 py-2.5 text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors ${
                      errors.correu
                        ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                        : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                    }`}
                  />
                  {errors.correu && (
                    <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.correu}</span>
                    </p>
                  )}
                </div>

                {/* Operational Inquiry */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="consultaOperativa"
                    className="block text-[11px] font-mono font-semibold text-[#0B192C] uppercase tracking-wider"
                  >
                    {t.contact.messageLabel} <span className="text-[#9B1D22]">*</span>
                  </label>
                  <textarea
                    id="consultaOperativa"
                    name="consultaOperativa"
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    value={formData.consultaOperativa}
                    onChange={(e) => {
                      setFormData({ ...formData, consultaOperativa: e.target.value });
                      if (errors.consultaOperativa)
                        setErrors({ ...errors, consultaOperativa: undefined });
                    }}
                    className={`w-full bg-white border rounded-sm p-3.5 text-sm text-[#0B192C] placeholder-[#8B9BB0] focus:outline-none focus:ring-1 transition-colors resize-y ${
                      errors.consultaOperativa
                        ? 'border-[#9B1D22] focus:border-[#9B1D22] focus:ring-[#9B1D22]'
                        : 'border-[#CBD5E1] focus:border-[#0B192C] focus:ring-[#0B192C]'
                    }`}
                  />
                  {errors.consultaOperativa && (
                    <p className="text-[11px] text-[#9B1D22] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.consultaOperativa}</span>
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 text-sm font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] disabled:opacity-50 rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>{t.contact.submittingBtn}</span>
                    ) : (
                      <>
                        <span>{t.contact.submitBtn}</span>
                        <Send className="w-4 h-4 text-[#E4BE67]" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-[#5C6F84] mt-2.5">
                    {t.contact.gdprNote}
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
