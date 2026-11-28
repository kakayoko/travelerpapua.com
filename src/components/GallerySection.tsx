import React, { useState } from 'react';
import { GalleryItem, Language } from '../types';
import { galleryItems } from '../data/gallery';
import { translations } from '../data/translations';
import { ChevronLeft, ChevronRight, Maximize2, X, MapPin, Camera } from 'lucide-react';

interface GallerySectionProps {
  lang: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang }) => {
  const t = translations[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const filteredItems = galleryItems.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const activeItem = filteredItems[currentIndex] || filteredItems[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  return (
    <section id="galeri" className="py-16 sm:py-20 bg-slate-900/40 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
            Real Travel & Tour Documentation
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-['Outfit']">
            {t.gallery.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            onClick={() => handleSelectCategory('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'all'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {t.gallery.all}
          </button>
          <button
            onClick={() => handleSelectCategory('rajaampat')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'rajaampat'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {t.gallery.rajaampat}
          </button>
          <button
            onClick={() => handleSelectCategory('island')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'island'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {t.gallery.island}
          </button>
          <button
            onClick={() => handleSelectCategory('city')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'city'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {t.gallery.city}
          </button>
          <button
            onClick={() => handleSelectCategory('fishing')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              selectedCategory === 'fishing'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {t.gallery.fishing}
          </button>
        </div>

        {/* Featured Slider / Carousel View */}
        {activeItem && (
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl mb-8 group">
            <div className="relative aspect-video max-h-[540px] w-full overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title[lang]}
                className="w-full h-full object-cover object-center transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              {/* Prev & Next Controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-slate-700 text-white flex items-center justify-center transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-slate-700 text-white flex items-center justify-center transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Maximize Lightbox Button */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-950/80 hover:bg-slate-900 border border-slate-700 text-slate-200 hover:text-white transition-colors"
                title="Buka Layar Penuh"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Caption & Location Banner */}
              <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 bg-slate-950/80 backdrop-blur-md p-4 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeItem.location}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {activeItem.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {activeItem.caption[lang]}
                  </p>
                </div>

                <div className="text-xs text-slate-400 font-mono shrink-0">
                  {currentIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Thumbnail Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              className={`relative rounded-lg overflow-hidden aspect-video border transition-all ${
                currentIndex === idx
                  ? 'border-teal-400 ring-2 ring-teal-400/30 opacity-100 scale-[1.02]'
                  : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={item.image}
                alt={item.title[lang]}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-white pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Camera className="w-4 h-4 text-teal-400" />
              <span>{activeItem.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">{activeItem.location}</span>
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
              aria-label="Tutup Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center p-2 sm:p-6">
            <img
              src={activeItem.image}
              alt={activeItem.title[lang]}
              className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="text-center text-xs text-slate-300 max-w-xl mx-auto pb-2">
            {activeItem.caption[lang]}
          </div>
        </div>
      )}
    </section>
  );
};
