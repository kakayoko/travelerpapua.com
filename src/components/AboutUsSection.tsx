import React from 'react';
import { Language } from '../types';
import { teamGuides } from '../data/guides';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { ShieldCheck, HeartHandshake, Compass, MessageCircle, Award, Check } from 'lucide-react';

interface AboutUsProps {
  lang: Language;
}

export const AboutUsSection: React.FC<AboutUsProps> = ({ lang }) => {
  const t = translations[lang];

  const waGuideUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo tim travelerspapua.com, saya ingin konsultasi perjalanan dan kenalan dengan guide lokal sebelum booking.'
      : 'Hello travelerspapua.com team, I would like to consult and chat with the local guide team before booking.'
  )}`;

  return (
    <section id="tentang-kami" className="py-16 sm:py-24 bg-slate-900/60 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Statement Banner */}
        <div className="bg-gradient-to-r from-teal-950/60 via-slate-900 to-slate-950 border border-teal-500/20 rounded-2xl p-6 sm:p-10 mb-16 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block mb-2">
              travelerspapua.com · Local Hospitality Pledge
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-['Outfit'] leading-snug">
              {t.aboutUs.quote}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.aboutUs.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={waGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'id' ? 'Hubungi Pemandu Kami Langsung' : 'Contact Our Guides Directly'}</span>
              </a>

              <span className="text-xs text-slate-400">
                {lang === 'id' ? 'Tersedia 24/7 via WhatsApp' : 'Available 24/7 on WhatsApp'}
              </span>
            </div>
          </div>

          {/* Official Emblem Badge */}
          <div className="shrink-0 flex flex-col items-center p-4 rounded-2xl bg-slate-950/80 border border-teal-500/30 text-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-1.5 shadow-lg overflow-hidden border border-slate-700 mb-2.5">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg"
                alt="Logo Resmi travelerspapua.com"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-bold text-white tracking-tight">travelerspapua.com</span>
            <span className="text-[10px] text-teal-400 uppercase tracking-wider font-semibold">Official Emblem</span>
          </div>
        </div>

        {/* 3 Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {t.aboutUs.values.map((v, idx) => {
            const icons = [ShieldCheck, Compass, HeartHandshake];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-teal-950 border border-teal-800/60 flex items-center justify-center text-teal-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Meet Our Guides & Buddies */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
              {t.aboutUs.meetGuides}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {lang === 'id'
                ? 'Pemandu lokal bersertifikat dan berdedikasi tinggi yang siap mendampingi perjalanan Anda.'
                : 'Certified and passionate local guides ready to accompany you every step of the journey.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div>
                  {/* Avatar & Experience badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-teal-500/50 flex items-center justify-center text-teal-300 font-bold text-base">
                      {guide.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{guide.name}</h4>
                      <p className="text-[11px] text-teal-400 font-medium">
                        {guide.role[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Specialty */}
                  <div className="mb-3 pb-3 border-b border-slate-800 text-xs">
                    <span className="text-slate-400 block text-[11px] font-medium">
                      {lang === 'id' ? 'Keahlian Utama:' : 'Specialty:'}
                    </span>
                    <span className="text-slate-200 font-semibold">
                      {guide.specialty[lang]}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {guide.bio[lang]}
                  </p>
                </div>

                {/* Footer Languages & Experience */}
                <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-amber-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>{guide.experienceYears} {lang === 'id' ? 'Tahun Jam Terbang' : 'Years Experience'}</span>
                  </span>
                  <span>{guide.languages[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
