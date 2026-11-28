import React from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { X, Download, FileText, Clock, MapPin, CheckCircle, Share2, Printer, MessageCircle } from 'lucide-react';

interface CityTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const CityTourModal: React.FC<CityTourModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  const t = translations[lang];

  const itinerarySchedule = [
    {
      time: '08.30 - 09.00 WIT',
      title: lang === 'id' ? 'Penjemputan Hotel / Bandara DEO Sorong' : 'Pickup at Hotel / Domine Eduard Osok (DEO) Airport',
      desc:
        lang === 'id'
          ? 'Tim pemandu travelerspapua.com menjemput Anda dengan kendaraan ber-AC yang nyaman. Briefing singkat perjalanan dan cek kesiapan barang bawaan.'
          : 'travelerspapua.com guide team meets you with a comfortable air-conditioned vehicle. Brief trip orientation and gear check.',
      location: 'Bandara DEO / Hotel di Kota Sorong',
    },
    {
      time: '09.15 - 10.30 WIT',
      title: lang === 'id' ? 'Pagoda Sapta Ratna (Viewpoint Kota & Pelabuhan)' : 'Sapta Ratna Pagoda (360° Overlook & Photo Stop)',
      desc:
        lang === 'id'
          ? 'Mendaki ke vihara di atas bukit Kampung Baru. Menikmati pemandangan lepas ke arah Selat Dampier, Pulau Doom, dan kesibukan kapal di Pelabuhan Sorong. Spot foto terbaik!'
          : 'Climb up the serene hilltop temple in Kampung Baru. Admire uninterrupted panoramic views of Dampier Strait, Doom Island, and the bustling harbor.',
      location: 'Kampung Baru, Sorong Barat',
    },
    {
      time: '10.45 - 11.45 WIT',
      title: lang === 'id' ? 'Monumen Tugu Minyak Sorong & Sejarah NNGPM' : 'Sorong Oil Monument & Dutch Colonial Oil History',
      desc:
        lang === 'id'
          ? 'Mengenal sejarah awal mula Kota Sorong sebagai pusat pengeboran minyak bumi pertama di tanah Papua oleh maskapai Belanda NNGPM sejak tahun 1935.'
          : 'Learn the foundational history of Sorong as the pioneer oil drilling hub of Papua founded by the Dutch NNGPM syndicate in 1935.',
      location: 'Pusat Kota Sorong',
    },
    {
      time: '12.00 - 13.30 WIT',
      title: lang === 'id' ? 'Makan Siang Khas: Papeda & Ikan Kuah Kuning' : 'Authentic Lunch: Papeda & Yellow Snapper Broth',
      desc:
        lang === 'id'
          ? 'Mencicipi kuliner khas Papua yang otentik. Papeda sagu disajikan hangat dengan ikan kakap kuah kuning rempah, tumis kangkung bunga pepaya, dan sambal colo-colo.'
          : 'Taste the quintessential Papuan meal: warm sago papeda paired with yellow herb snapper broth, papaya flower greens, and colo-colo chili sambal.',
      location: 'Rumah Makan Khas Papua Sorong',
    },
    {
      time: '13.45 - 15.15 WIT',
      title: lang === 'id' ? 'Pasar Tradisional Modern Rufei' : 'Rufei Modern Traditional Market',
      desc:
        lang === 'id'
          ? 'Melihat denyut kehidupan masyarakat lokal Papua. Sentra kerajinan tas Noken rajutan mama-mama Papua, buah merah khas, sirih pinang, dan minyak kayu putih asli.'
          : 'Experience local culture at Rufei Market. Explore handmade indigenous Noken string bags woven by local Papuan artisans, indigenous red fruit oil, and local crafts.',
      location: 'Distrik Sorong Barat',
    },
    {
      time: '15.30 - 16.45 WIT',
      title: lang === 'id' ? 'Pusat Oleh-oleh Abon Gulung Hawaii Sorong' : 'Hawaii Beef Floss Roll Souvenir Bakery',
      desc:
        lang === 'id'
          ? 'Belanja oleh-oleh roti abon gulung legendaris yang empuk dan penuh isi daging sapi/tuna. Tim kami membantu memilihkan paket kemasan yang aman untuk bagasi pesawat.'
          : 'Shop the legendary Sorong beef floss pastry rolls packed fresh. Our guide assists you with airline-approved carton packaging for hassle-free check-in.',
      location: 'Jl. Bubara No. 1, Sorong',
    },
    {
      time: '17.00 - 18.30 WIT',
      title: lang === 'id' ? 'Tembok Berlin & Kelapa Bakar Rempah Sunset' : 'Berlin Wall Promenade & Roasted Herbal Coconut Sunset',
      desc:
        lang === 'id'
          ? 'Menutup hari di tepian tanggul laut Tembok Berlin. Menikmati angin sepoi-sepoi, kelapa bakar rempah jahe madu, dan pemandangan sunset keemasan di atas laut.'
          : 'Conclude the day along the coastal Berlin Wall seawall promenade. Savor warm herbal roasted coconut while watching a vibrant Pacific sunset over the ocean.',
      location: 'Tembok Berlin, Tepi Pantai Sorong',
    },
    {
      time: '18.30 - 19.00 WIT',
      title: lang === 'id' ? 'Pengantaran Kembali ke Hotel / Bandara' : 'Drop-off Back at Hotel or Airport',
      desc:
        lang === 'id'
          ? 'Perjalanan selesai dengan selamat, penuh kenangan indah, dan membawa oleh-oleh khas Kota Sorong.'
          : 'Safe return drop-off at your hotel or DEO airport with wonderful memories of Sorong City.',
      location: 'Hotel / DEO Airport Sorong',
    },
  ];

  const handleDownloadDoc = () => {
    const link = document.createElement('a');
    link.href = `/api/itinerary-doc?lang=${encodeURIComponent(lang)}`;
    link.download = `ITINERARY_CITY_TOUR_SORONG_${lang.toUpperCase()}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const waBookingUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo travelerspapua.com, saya sudah membaca Itinerary City Tour Sorong dan ingin memesan paket tour ini untuk tanggal: ...'
      : 'Hello travelerspapua.com, I read the Sorong City Tour Itinerary and want to book this tour for date: ...'
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block">
                {t.cityTourDoc.tag}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                {t.cityTourDoc.modalTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {t.cityTourDoc.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Tutup modal itinerary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="px-6 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="font-medium text-slate-200">
              {lang === 'id' ? 'Format File: ' : 'File Format: '}
            </span>
            <span className="font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
              .DOC (Word / Docs)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadDoc}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-600 hover:bg-teal-500 text-white font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.cityTourDoc.buttonDownload}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-700 hover:border-slate-600 bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Cetak' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {/* Key Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-500 block">{lang === 'id' ? 'Durasi' : 'Duration'}</span>
              <span className="font-semibold text-white">08.30 - 19.00 WIT</span>
            </div>
            <div>
              <span className="text-slate-500 block">{lang === 'id' ? 'Titik Kumpul' : 'Meeting Point'}</span>
              <span className="font-semibold text-white">Hotel / Bandara</span>
            </div>
            <div>
              <span className="text-slate-500 block">{lang === 'id' ? 'Biaya' : 'Price'}</span>
              <span className="font-semibold text-teal-400">Rp 250.000 / pax</span>
            </div>
            <div>
              <span className="text-slate-500 block">{lang === 'id' ? 'Pendamping' : 'Companion'}</span>
              <span className="font-semibold text-amber-400">Guide Asli Sorong</span>
            </div>
          </div>

          {/* Timeline schedule */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {lang === 'id' ? 'Rundown Perjalanan Lengkap' : 'Complete Step-by-Step Rundown'}
            </h4>

            <div className="relative border-l border-teal-500/30 pl-5 ml-2 space-y-6">
              {itinerarySchedule.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-teal-500 border-2 border-slate-900" />

                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{item.time}</span>
                  </div>

                  <h5 className="text-sm font-bold text-white mt-1">
                    {item.title}
                  </h5>

                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1.5">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span>{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Advice Box */}
          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-amber-300 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>{lang === 'id' ? 'Catatan Penting Pelanggan' : 'Customer Travel Advice'}</span>
            </div>
            <p>
              {lang === 'id'
                ? 'Jadwal di atas bersifat fleksibel. Dapat disesuaikan dengan jam kedatangan pesawat atau jam keberangkatan kapal cepat ke Waisai (Raja Ampat). Hubungi pemandu kami melalui WhatsApp untuk modifikasi rute.'
                : 'The schedule is fully flexible. We can adjust the timings to match your flight arrival or Raja Ampat express ferry departure at the harbor.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleDownloadDoc}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.cityTourDoc.buttonDownload}</span>
          </button>

          <a
            href={waBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Pesan Tour Ini via WhatsApp' : 'Book This Tour on WhatsApp'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
