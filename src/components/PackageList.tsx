import React, { useState } from 'react';
import { TourPackage, Language } from '../types';
import { tourPackages } from '../data/packages';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { PackageDetailModal } from './PackageDetailModal';
import {
  Check,
  MessageCircle,
  FileText,
  Users,
  Clock,
  Info,
  Maximize2,
  Sparkles,
  ArrowRight,
  Eye,
} from 'lucide-react';

interface PackageListProps {
  lang: Language;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenCityTourDoc: () => void;
}

export const PackageList: React.FC<PackageListProps> = ({
  lang,
  selectedCategory,
  onSelectCategory,
  onOpenCityTourDoc,
}) => {
  const t = translations[lang];
  const [modalPackage, setModalPackage] = useState<TourPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Filter packages based on selected category
  const displayPackages = tourPackages.filter((pkg) => {
    if (selectedCategory === 'all') return true;
    return pkg.category === selectedCategory;
  });

  const handleOpenDetail = (pkg: TourPackage) => {
    setModalPackage(pkg);
    setIsModalOpen(true);
  };

  const getWhatsAppUrl = (pkg: TourPackage) => {
    const text = encodeURIComponent(pkg.whatsAppTemplate[lang]);
    return `https://wa.me/${WHATSAPP_INTL}?text=${text}`;
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(amount);
  };

  return (
    <section id="paket-wisata" className="py-16 sm:py-24 bg-slate-900/40 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>travelerspapua.com · Spot & Paket Unggulan</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
              {t.packages.sectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.packages.sectionSubtitle}
            </p>
          </div>

          <div className="text-xs text-slate-400 bg-slate-950/80 px-3.5 py-2 rounded-lg border border-slate-800 shrink-0 self-start md:self-auto">
            {lang === 'id'
              ? '💡 Klik kotak paket mana saja untuk melihat detail lengkap (Pop-up)'
              : '💡 Click any package card to view full details (Pop-up)'}
          </div>
        </div>

        {/* Dynamic Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-3 border-b border-slate-800">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === 'all'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {lang === 'id' ? 'Semua Paket' : 'All Packages'}
          </button>
          <button
            onClick={() => onSelectCategory('rajaampat')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === 'rajaampat'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {lang === 'id' ? '1. Open Trip Raja Ampat' : '1. Raja Ampat Open Trip'}
          </button>
          <button
            onClick={() => onSelectCategory('island')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === 'island'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {lang === 'id' ? '2. Sorong Kepulauan / Hopping Island' : '2. Sorong Island Hopping'}
          </button>
          <button
            onClick={() => onSelectCategory('city')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === 'city'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {lang === 'id' ? '3. City Tour' : '3. City Tour'}
          </button>
          <button
            onClick={() => onSelectCategory('fishing')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === 'fishing'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {lang === 'id' ? '4. Fun Fishing / Mancing' : '4. Fun Fishing / Angling'}
          </button>
        </div>

        {/* Dynamic Interactive Cards Grid (Kotak-Kotak Dinamis) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {displayPackages.map((pkg) => {
            const isCityTour = pkg.id === 'city-tour-sorong';

            return (
              <div
                key={pkg.id}
                onClick={() => handleOpenDetail(pkg)}
                className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-teal-500/70 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Visual Thumbnail Box */}
                <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-950">
                  <img
                    src={pkg.image}
                    alt={pkg.title[lang]}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

                  {/* Pop-up Indicator Badge */}
                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-teal-300 border border-slate-700/80 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 shadow-md group-hover:border-teal-400 group-hover:text-white transition-colors">
                    <Eye className="w-3.5 h-3.5 text-teal-400" />
                    <span>{lang === 'id' ? 'Lihat Detail Pop-up' : 'View Pop-up Details'}</span>
                  </div>

                  {/* Clean Metadata Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      <span className="font-medium">{pkg.duration[lang]}</span>
                      {pkg.minPax && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="flex items-center gap-1 font-medium">
                            <Users className="w-3.5 h-3.5 text-teal-400" />
                            <span>Min {pkg.minPax} Pax</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content (Kotak Detail) */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-teal-300 transition-colors">
                        {pkg.title[lang]}
                      </h3>
                      <Maximize2 className="w-4 h-4 text-slate-500 group-hover:text-teal-400 shrink-0 mt-1 transition-colors" />
                    </div>

                    <p className="text-xs text-teal-400 font-medium mb-4">
                      {pkg.tagline[lang]}
                    </p>

                    {/* Price Block */}
                    <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl flex items-baseline justify-between mb-4">
                      <div>
                        <span className="text-[11px] text-slate-400 block font-medium">
                          {lang === 'id' ? 'Tarif Paket' : 'Package Rate'}
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-xs font-bold text-teal-400">Rp</span>
                          <span className="text-2xl font-extrabold text-white tabular-nums tracking-tight">
                            {formatPrice(pkg.price)}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {pkg.priceUnit[lang]}
                      </span>
                    </div>

                    {/* Description Teaser */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {pkg.description[lang]}
                    </p>

                    {/* Highlights Preview */}
                    <div className="pt-3 border-t border-slate-800">
                      <span className="text-xs font-semibold text-slate-300 block mb-2">
                        {lang === 'id' ? 'Highlight Utama:' : 'Key Highlights:'}
                      </span>
                      <ul className="space-y-1 text-xs text-slate-400">
                        {pkg.highlights[lang].slice(0, 3).map((hl, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                            <span className="truncate">{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Request Note (e.g. Malasigi > 2 days) */}
                    {pkg.customRequestNote && (
                      <div className="mt-3 p-2.5 rounded-lg bg-teal-950/40 border border-teal-800/40 text-[11px] text-teal-300 flex items-start gap-1.5">
                        <Info className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{pkg.customRequestNote[lang]}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions Strip */}
                  <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
                    {/* Primary Button: Open Pop-up Detail */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDetail(pkg);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4 text-teal-400" />
                      <span>{lang === 'id' ? 'Buka Detail (Pop-up)' : 'View Details (Pop-up)'}</span>
                    </button>

                    {/* Direct WhatsApp Booking */}
                    <a
                      href={getWhatsAppUrl(pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors whitespace-nowrap shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.packages.bookNow}</span>
                    </a>

                    {/* Special Itinerary Button for City Tour */}
                    {isCityTour && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenCityTourDoc();
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2.5 text-xs font-medium rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 transition-colors whitespace-nowrap"
                        title="Download / Baca DOC"
                      >
                        <FileText className="w-4 h-4 text-amber-400" />
                        <span>.DOC</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pop-up Detail Modal */}
      <PackageDetailModal
        packageItem={modalPackage}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lang={lang}
        onOpenCityTourDoc={onOpenCityTourDoc}
      />
    </section>
  );
};
