import React from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_PHONE, WHATSAPP_INTL } from '../data/translations';
import { Compass, MessageCircle, MapPin, Phone, Clock, Instagram, Youtube, Mail } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  const waUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo travelerspapua.com, saya ingin reservasi tour dan tanya informasi wisata Sorong.'
      : 'Hello travelerspapua.com, I want to book a tour and ask about Sorong tourism.'
  )}`;

  return (
    <footer id="kontak" className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand & Mission */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-full bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-slate-700">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg"
                  alt="Logo travelerspapua.com"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">
                travelerspapua<span className="text-teal-400">.com</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {lang === 'id'
                ? 'Solusi terpercaya bagi wisatawan yang ingin menjelajahi Kota Sorong, observasi Cenderawasih Malasigi, jelajah kepulauan eksotis, dan City Tour tanpa rasa cemas.'
                : 'Your trusted gateway to explore Sorong City, Malasigi Birds of Paradise observation, island hopping, and City Tours with absolute peace of mind.'}
            </p>
            <div className="text-xs text-teal-400 font-medium">
              {lang === 'id'
                ? '“Jelajahi Sorong Tanpa Rasa Takut Sendiri”'
                : '“Explore Sorong with Confidence and Warmth”'}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {lang === 'id' ? 'Navigasi Wisata' : 'Tour Navigation'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#paket-wisata" className="hover:text-white transition-colors">
                  {t.nav.packages}
                </a>
              </li>
              <li>
                <a href="#rekomendasi" className="hover:text-white transition-colors">
                  {t.nav.recommendations}
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#ulasan" className="hover:text-white transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#tentang-kami" className="hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {t.contact.title}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-mono font-medium">{WHATSAPP_PHONE}</span>
                  <span className="text-[11px] text-slate-500">{lang === 'id' ? 'Telepon & WhatsApp Resmi' : 'Official WhatsApp & Call'}</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{t.contact.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{t.contact.openHours}</span>
              </li>
            </ul>

            <div className="mt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat Langsung via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Social Media & Verification */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {t.contact.socials}
            </h4>
            <div className="flex items-center gap-2 mb-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Instagram travelerspapua.com"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="YouTube Channel travelerspapua.com"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@travelerspapua.com"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label="Email info@travelerspapua.com"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} travelerspapua.com. {t.footer.rights}
          </div>
          <div className="flex items-center gap-4">
            <span>Kota Sorong</span>
            <span aria-hidden="true">·</span>
            <span>Papua Barat Daya</span>
            <span aria-hidden="true">·</span>
            <span>Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
