import React from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalModalProps {
  type: 'avis' | 'privacitat' | 'cookies' | 'incoterms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const { t } = useLanguage();
  if (!type) return null;

  const current = t.legal.docs[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#FAF9F6] border border-[#0B192C] rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-[#0B192C] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#D4DCE4] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#9B1D22] font-semibold uppercase tracking-[0.16em]">
              {current.tag}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C]">
              {current.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xs text-[#415368] hover:text-[#0B192C] cursor-pointer"
            aria-label={t.legal.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#2D3E52] leading-relaxed">
          {current.body.map((par, idx) => (
            <p key={idx}>{par}</p>
          ))}
        </div>

        <div className="p-4 bg-[#0B192C] border border-[#C6933A]/35 rounded-sm text-xs text-[#E4BE67] flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 text-[#E4BE67] shrink-0" />
          <span>{t.legal.reminder}</span>
        </div>

        <div className="flex justify-end pt-2 border-t border-[#D4DCE4]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer"
          >
            {t.legal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
