import React, { useState } from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { MessageCircle, Menu, X, Globe } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang];

  const waUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo travelerspapua.com, saya ingin konsultasi perjalanan dan paket wisata di Kota Sorong.'
      : 'Hello travelerspapua.com, I would like to consult regarding travel packages and tours in Sorong City.'
  )}`;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Zone 1: Brand Wordmark */}
          <a href="#" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-full bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-slate-700/80 group-hover:border-teal-400 transition-colors">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg"
                alt="Logo travelerspapua.com"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">
                travelerspapua<span className="text-teal-400">.com</span>
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
            <a href="#paket-wisata" className="hover:text-white transition-colors whitespace-nowrap">
              {t.nav.packages}
            </a>
            <a href="#rekomendasi" className="hover:text-white transition-colors whitespace-nowrap">
              {t.nav.recommendations}
            </a>
            <a href="#galeri" className="hover:text-white transition-colors whitespace-nowrap">
              {t.nav.gallery}
            </a>
            <a href="#ulasan" className="hover:text-white transition-colors whitespace-nowrap">
              {t.nav.reviews}
            </a>
            <a href="#tentang-kami" className="hover:text-white transition-colors whitespace-nowrap">
              {t.nav.about}
            </a>
          </nav>

          {/* Zone 3: Language Toggle & Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-700 hover:border-slate-600 bg-slate-900 text-slate-200 transition-colors"
              title={lang === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian'}
            >
              <Globe className="w-3.5 h-3.5 text-teal-400" />
              <span className="uppercase font-semibold tracking-wider">{lang}</span>
            </button>

            {/* Primary Action: WhatsApp */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span className="hidden sm:inline">{t.nav.bookWA}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-200">
            <a
              href="#paket-wisata"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-800"
            >
              {t.nav.packages}
            </a>
            <a
              href="#rekomendasi"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-800"
            >
              {t.nav.recommendations}
            </a>
            <a
              href="#galeri"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-800"
            >
              {t.nav.gallery}
            </a>
            <a
              href="#ulasan"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-800"
            >
              {t.nav.reviews}
            </a>
            <a
              href="#tentang-kami"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-800"
            >
              {t.nav.about}
            </a>
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-end">
            <div className="text-xs text-slate-400">
              WA: <span className="text-slate-200 font-mono">082398581997</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
