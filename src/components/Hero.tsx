import React from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { ShieldCheck, HeartHandshake, MapPin, Compass, ArrowRight, MessageCircle } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onSelectCategory: (category: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onSelectCategory }) => {
  const t = translations[lang];

  const waConsultUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo travelerspapua.com! Saya sedang merencanakan trip ke Sorong dan butuh info serta rekomendasi wisata. Bisa dibantu?'
      : 'Hello travelerspapua.com! I am planning a trip to Sorong and need travel info and recommendations. Can you advise?'
  )}`;

  return (
    <section className="relative bg-slate-950 text-slate-100 overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800">
      {/* Background Image Scrim */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="/src/assets/images/hero_sorong_islands_1794470898445.jpg"
          alt="Lanskap Kepulauan Sorong Papua Barat Daya"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Kicker - Zero Pill Text */}
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 tracking-wider uppercase mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>Kota Sorong · Papua Barat Daya · Indonesia</span>
        </div>

        {/* Main Headline */}
        <div className="max-w-3xl mb-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Outfit']" style={{ textWrap: 'balance' }}>
            <span className="text-slate-300 font-light block text-xl sm:text-2xl lg:text-3xl mb-1">
              {t.hero.titleHighlight}
            </span>
            <span className="text-white">
              {t.hero.titleMain}
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white leading-relaxed max-w-2xl" style={{ color: '#ffffff' }}>
            {t.hero.description}
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 mb-12">
          <a
            href="#paket-wisata"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm transition-colors whitespace-nowrap"
          >
            <span>{t.hero.ctaExplore}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={waConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{t.hero.ctaQuickWA}</span>
          </a>
        </div>

        {/* Quick Problem-Solver Interactive Strip */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 mb-12 shadow-xl backdrop-blur-sm">
          <div className="mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>{t.quickPlanner.title}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {t.quickPlanner.subtitle}
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('rajaampat')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                1. Open Trip Raja Ampat
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optRajaAmpat}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('island')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                2. Sorong Kepulauan / Hopping Island
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optIsland}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('city')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                3. City Tour
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optCity}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('fishing')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                4. Fun Fishing / Mancing
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optFishing}
              </span>
            </a>
          </div>
        </div>

        {/* Proof / Trust Markers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800/80">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat2}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat2Sub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat1}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat1Sub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat3}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat3Sub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
