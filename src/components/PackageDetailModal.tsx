import React, { useEffect } from 'react';
import { TourPackage, Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import {
  X,
  Clock,
  Users,
  Check,
  MessageCircle,
  FileText,
  Info,
  MapPin,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface PackageDetailModalProps {
  packageItem: TourPackage | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOpenCityTourDoc: () => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  packageItem,
  isOpen,
  onClose,
  lang,
  onOpenCityTourDoc,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !packageItem) return null;

  const t = translations[lang];

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(amount);
  };

  const whatsAppUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    packageItem.whatsAppTemplate[lang]
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Banner with Image */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-950 shrink-0">
          <img
            src={packageItem.image}
            alt={packageItem.title[lang]}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-950/60" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-700 transition-colors shadow-lg"
            aria-label="Tutup Pop-up"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Tag & Metadata */}
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block mb-1">
                travelerspapua.com · {packageItem.category.toUpperCase()}
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight font-['Outfit']">
                {packageItem.title[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {packageItem.tagline[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Highlights Bar */}
        <div className="px-5 sm:px-6 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>{packageItem.duration[lang]}</span>
            </span>

            {packageItem.minPax && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Users className="w-3.5 h-3.5 text-teal-400" />
                  <span>Min {packageItem.minPax} Pax</span>
                </span>
              </>
            )}
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-slate-400 text-xs">
              {lang === 'id' ? 'Biaya:' : 'Price:'}
            </span>
            <span className="text-xs font-bold text-teal-400">Rp</span>
            <span className="text-lg sm:text-xl font-extrabold text-white tabular-nums">
              {formatPrice(packageItem.price)}
            </span>
            <span className="text-slate-400 text-[11px]">
              {packageItem.priceUnit[lang]}
            </span>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {/* Detailed Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              {lang === 'id' ? 'Tentang Paket & Pengalaman' : 'Package Overview & Experience'}
            </h4>
            <p className="text-slate-200 leading-relaxed text-sm">
              {packageItem.description[lang]}
            </p>
          </div>

          {/* Highlights */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.packages.highlightsTitle}</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {packageItem.highlights[lang].map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's Included */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.packages.includedTitle}</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {packageItem.whatsIncluded[lang].map((inc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Custom Request Note */}
          {packageItem.customRequestNote && (
            <div className="p-3.5 rounded-xl bg-teal-950/50 border border-teal-800/60 flex items-start gap-2.5 text-xs text-teal-200">
              <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-semibold mb-0.5">
                  {lang === 'id' ? 'Permintaan Khusus / Fleksibilitas:' : 'Custom Request / Group Flexibility:'}
                </strong>
                <span>{packageItem.customRequestNote[lang]}</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTAs */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {packageItem.hasItineraryDoc && (
              <button
                onClick={() => {
                  onClose();
                  onOpenCityTourDoc();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition-colors"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>{t.cityTourDoc.buttonRead}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3 py-2 text-xs text-slate-400 hover:text-white transition-colors"
            >
              {lang === 'id' ? 'Tutup' : 'Close'}
            </button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>{t.packages.bookNow}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
