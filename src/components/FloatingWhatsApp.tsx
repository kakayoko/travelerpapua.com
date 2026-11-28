import React from 'react';
import { Language } from '../types';
import { WHATSAPP_INTL } from '../data/translations';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  lang: Language;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang }) => {
  const waUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo travelerspapua.com, saya ingin konsultasi paket wisata & info Kota Sorong.'
      : 'Hello travelerspapua.com, I would like to consult about tours and Sorong travel info.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 group">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white pl-3.5 pr-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-emerald-400/40"
        aria-label="Hubungi WhatsApp 082398581997"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full animate-ping" />
        </div>
        <div className="text-left">
          <span className="block text-[11px] font-bold tracking-tight leading-tight">
            WhatsApp Kami
          </span>
          <span className="block text-[10px] text-emerald-100 font-mono leading-none">
            082398581997
          </span>
        </div>
      </a>
    </div>
  );
};
