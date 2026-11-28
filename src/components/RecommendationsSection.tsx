import React, { useState } from 'react';
import { RecommendationItem, Language } from '../types';
import { recommendations } from '../data/recommendations';
import { translations, WHATSAPP_INTL } from '../data/translations';
import {
  Compass,
  Utensils,
  MapPin,
  Clock,
  Lightbulb,
  Search,
  MessageCircle,
  Landmark,
  Palmtree,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface RecommendationsSectionProps {
  lang: Language;
}

export const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({ lang }) => {
  const t = translations[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const filteredItems = recommendations.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const maxIndex = Math.max(0, filteredItems.length - 1);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
  };

  const getWAInquiryUrl = (item: RecommendationItem) => {
    const text = encodeURIComponent(
      lang === 'id'
        ? `Halo travelerspapua.com, saya ingin tanya info dan rekomendasi rute ke: ${item.name.id}. Bisakah dibantu atur transport / pemandu ke sana?`
        : `Hello travelerspapua.com, I would like to inquire about visiting: ${item.name.en}. Can a local guide assist with transport there?`
    );
    return `https://wa.me/${WHATSAPP_INTL}?text=${text}`;
  };

  return (
    <section id="rekomendasi" className="py-16 sm:py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Controls Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-4 border-b border-slate-800">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
              Sorong Travel Guide · Kotak & Slide
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-['Outfit']">
              {t.recommendations.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {t.recommendations.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Search Input */}
            <div className="relative w-48 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentIndex(0);
                }}
                placeholder={lang === 'id' ? 'Cari tempat / kuliner...' : 'Search spot / food...'}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-700 focus:border-teal-500 focus:outline-none text-slate-200 placeholder-slate-500"
              />
            </div>

            {/* Slider Navigation Arrows */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                disabled={filteredItems.length <= 1}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Rekomendasi Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={filteredItems.length <= 1}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Rekomendasi Selanjutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'all'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {t.recommendations.allTab}
          </button>
          <button
            onClick={() => handleCategoryChange('culinary')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'culinary'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {t.recommendations.culinaryTab}
          </button>
          <button
            onClick={() => handleCategoryChange('history')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'history'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {t.recommendations.historyTab}
          </button>
          <button
            onClick={() => handleCategoryChange('nature')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'nature'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {t.recommendations.natureTab}
          </button>
          <button
            onClick={() => handleCategoryChange('tips')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'tips'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {t.recommendations.tipsTab}
          </button>
        </div>

        {/* Compact Dynamic Slider Track (Kotak-Kotak & Slide) */}
        {filteredItems.length > 0 ? (
          <div className="relative overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / Math.min(filteredItems.length, 3))}%)`,
              }}
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] shrink-0 bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-all"
                >
                  <div>
                    {/* Top unboxed category & badge */}
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <div className="flex items-center gap-1.5 text-teal-400 font-medium text-[11px]">
                        {item.category === 'culinary' && <Utensils className="w-3.5 h-3.5" />}
                        {item.category === 'history' && <Landmark className="w-3.5 h-3.5" />}
                        {item.category === 'nature' && <Palmtree className="w-3.5 h-3.5" />}
                        {item.category === 'tips' && <HelpCircle className="w-3.5 h-3.5" />}
                        <span className="capitalize">{item.category}</span>
                      </div>

                      {item.badge && (
                        <span className="text-amber-400 font-medium text-[10px]">
                          {item.badge[lang]}
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                      {item.name[lang]}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1 mb-2.5">
                      <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-3">
                      {item.description[lang]}
                    </p>

                    {/* Best Time & Tips Box */}
                    <div className="pt-2.5 border-t border-slate-800/80 space-y-1.5 text-[11px]">
                      <div className="flex items-start gap-1.5 text-slate-300">
                        <Clock className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-slate-400">{t.recommendations.bestTimeLabel} </span>
                          <span className="text-slate-300 truncate block">{item.bestTime[lang]}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-1.5 text-slate-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                        <Lightbulb className="w-3 h-3 text-teal-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-teal-300">{t.recommendations.insiderTipLabel} </span>
                          <span className="text-slate-300 line-clamp-2">{item.tips[lang]}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="mt-4 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-500">
                      {lang === 'id' ? 'Butuh rute/transport?' : 'Need a local guide?'}
                    </span>
                    <a
                      href={getWAInquiryUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-teal-400 hover:text-teal-300 transition-colors text-xs"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>{lang === 'id' ? 'Tanya Pemandu via WA' : 'Ask Guide on WA'}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Slide Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-5">
              {filteredItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-6 bg-teal-400' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Rekomendasi slide ke-${idx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-10 text-slate-400 text-xs">
            {lang === 'id' ? 'Tidak ada rekomendasi yang sesuai pencarian.' : 'No recommendations match your search.'}
          </div>
        )}
      </div>
    </section>
  );
};
