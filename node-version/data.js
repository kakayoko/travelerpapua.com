export const BRAND_NAME = 'travelerspapua.com';
export const WHATSAPP_PHONE = '082398581997';
export const WHATSAPP_INTL = '6282398581997';

export const tourPackages = [
  {
    id: 'open-trip-raja-ampat',
    category: 'rajaampat',
    title: {
      id: '1. Open Trip Raja Ampat',
      en: '1. Raja Ampat Open Trip',
    },
    tagline: {
      id: 'Piaynemo, Telaga Bintang, Pasir Timbul, Sawinggrai & Arborek',
      en: 'Piaynemo, Star Lagoon, Pasir Timbul Sandbank, Sawinggrai & Arborek',
    },
    price: 1750000,
    priceUnit: {
      id: 'per orang (One Day Speedboat PP)',
      en: 'per person (One Day Speedboat Round-Trip)',
    },
    minPax: 1,
    duration: {
      id: '1 Hari Penuh (06.30 - 17.30 WIT) / Custom 3H2M',
      en: 'Full Day (06:30 - 17:30 WIT) / Custom 3D2N',
    },
    image: '/src/assets/images/raja_ampat_piaynemo_1795791484928.jpg',
    highlights: {
      id: [
        'Puncak Karst Piaynemo & Telaga Bintang (Star Lagoon) ikonik Raja Ampat',
        'Pasir Timbul Mansuar dengan air jernih toska',
        'Snorkeling bersama ikan karang di Dermaga Arborek / Yenbuba',
        'Pemberangkatan langsung dari Pelabuhan Rakyat Sorong',
        'Dokumentasi foto & video bersama pemandu lokal Papua',
      ],
      en: [
        'Iconic Piaynemo karst viewpoint & Telaga Bintang (Star Lagoon)',
        'Pasir Timbul white sandbar in turquoise waters',
        'Coral reef snorkeling at Arborek / Yenbuba Jetty',
        'Direct morning speedboat departure from Sorong Harbor',
        'Photo & video documentation with local Papuan guides',
      ],
    },
  },
  {
    id: 'sorong-kepulauan',
    category: 'island',
    title: {
      id: '2. Sorong Kepulauan / Hopping Island',
      en: '2. Sorong Islands / Island Hopping',
    },
    tagline: {
      id: 'Pulau Doom, Pulau Soop, Pulau Jefman & Pulau Um',
      en: 'Historic Doom, Soop, Jefman & Um Islands',
    },
    price: 200000,
    priceUnit: {
      id: 'per pax (One Day Trip)',
      en: 'per pax (One Day Trip)',
    },
    minPax: 10,
    duration: {
      id: '1 Hari Penuh (08.00 - 17.00 WIT)',
      en: 'Full Day (08:00 - 17:00 WIT)',
    },
    image: '/src/assets/images/sorong_island_snorkeling_1794470900283.jpg',
    highlights: {
      id: [
        'Pulau Doom: Kota tua kolonial & becak khas Doom',
        'Pulau Soop: Kampung nelayan ramah & pantai pasir halus',
        'Pulau Jefman: Bekas bandara bersejarah era Perang Pasifik',
        'Pulau Um: Ribuan kelelawar bergantungan di siang hari & snorkeling karang',
      ],
      en: [
        'Doom Island: Colonial heritage town & electric becaks',
        'Soop Island: Friendly fishing village & tranquil beaches',
        'Jefman Island: Historic WWII airstrip & turquoise waters',
        'Um Island: Daytime roosting fruit bats & healthy coral reefs',
      ],
    },
  },
  {
    id: 'city-tour-sorong',
    category: 'city',
    title: {
      id: '3. City Tour Sorong + Dokumentasi',
      en: '3. Sorong City Tour + Documentation',
    },
    tagline: {
      id: 'Pagoda Sapta Ratna, Tembok Berlin, Pasar Rufei & Abon Gulung Hawaii',
      en: 'Sapta Ratna Pagoda, Berlin Wall, Rufei Market & Hawaii Beef Rolls',
    },
    price: 250000,
    priceUnit: {
      id: 'per orang (min 2 pax)',
      en: 'per person (min 2 pax)',
    },
    minPax: 2,
    duration: {
      id: 'Setengah / 1 Hari Penuh (Fleksibel)',
      en: 'Half / Full Day (Flexible)',
    },
    image: '/src/assets/images/teman_jalan_sorong_1794470899954.jpg',
    hasItineraryDoc: true,
    highlights: {
      id: [
        'Pagoda Sapta Ratna: Viewpoint 360 derajat Kota & Pelabuhan Sorong',
        'Tembok Berlin Sorong: Kuliner seafood & kelapa bakar sunset',
        'Monumen Sorong / Tugu Minyak & Pasar Tradisional Modern Rufei',
        'Pusat Oleh-oleh Abon Gulung Hawaii & file itinerary .DOC',
      ],
      en: [
        'Sapta Ratna Pagoda: 360-degree overlook of Sorong City & harbor',
        'Sorong Berlin Wall: Seaside breeze & seafood stretch',
        'Sorong Oil Monument & Rufei Modern Market',
        'Hawaii Beef Roll Bakery & downloadable .DOC itinerary',
      ],
    },
  },
  {
    id: 'fun-fishing-mancing',
    category: 'fishing',
    title: {
      id: '4. Fun Fishing / Mancing',
      en: '4. Fun Fishing / Sea Angling',
    },
    tagline: {
      id: 'Spot Karang Pulau Soop, Jefman & Perairan Selat Dampier',
      en: 'Coral Reef Spots of Soop, Jefman & Dampier Strait Waters',
    },
    price: 450000,
    priceUnit: {
      id: 'per orang (Half / Full Day)',
      en: 'per person (Half / Full Day)',
    },
    minPax: 4,
    duration: {
      id: 'Half Day (06.00 - 12.00 WIT) / Full Day',
      en: 'Half Day (06:00 - 12:00 WIT) / Full Day',
    },
    image: '/src/assets/images/sorong_fun_fishing_1795791486142.jpg',
    highlights: {
      id: [
        'Spot mancing karang & tubiran (kakap merah, kerapu, kuwe, barakuda)',
        'Perahu, kapten lokal ahli arus & umpan segar + coolbox es',
        'Opsi bakar ikan segar langsung di pantai pulau terdekat',
        'Dokumentasi foto & video momen strike',
      ],
      en: [
        'Productive reef & drop-off spots (red snapper, grouper, trevally, barracuda)',
        'Boat, local fishing captain, fresh bait & ice cooler',
        'Optional fresh beachfront fish BBQ on a nearby island',
        'Action photo & video catch documentation',
      ],
    },
  },
];

export const recommendations = [
  { name: 'Roti Abon Gulung Hawaii Sorong', cat: 'Kuliner Khas', loc: 'Jl. Bubara No. 1, Sorong', tip: 'Beli sebelum sore agar pilihan rasa original, keju, dan tuna masih lengkap.' },
  { name: 'Papeda & Ikan Kuah Kuning', cat: 'Kuliner Khas', loc: 'Jl. Sam Ratulangi / Kampung Baru', tip: 'Sajikan hangat dengan sambal colo-colo dan sayur bunga pepaya.' },
  { name: 'Kelapa Bakar Rempah Tembok Berlin', cat: 'Kuliner & Hangout', loc: 'Tanggul Tembok Berlin', tip: 'Nikmati sore hari sambil menatap siluet Pulau Doom saat sunset.' },
  { name: 'Pulau Doom (Kota Tua)', cat: 'Sejarah', loc: '10 menit dari Pelabuhan Rakyat', tip: 'Keliling pulau naik becak unik khas Pulau Doom.' },
  { name: 'Pagoda Sapta Ratna', cat: 'Sejarah & Viewpoint', loc: 'Bukit Kampung Baru', tip: 'Spot foto 360 derajat terbaik menghadap Pelabuhan Sorong.' },
  { name: 'Pantai Tanjung Kasuari', cat: 'Alam & Pantai', loc: 'Distrik Sorong Barat', tip: 'Pasir putih bersih dengan ombak tenang, cocok untuk piknik sore.' },
];

export const galleryItems = [
  { id: 'gal-1', category: 'rajaampat', title: 'Puncak Karst Piaynemo Raja Ampat', location: 'Piaynemo & Telaga Bintang', image: '/src/assets/images/raja_ampat_piaynemo_1795791484928.jpg', caption: 'Gugusan pulau batu kapur dan laguna toska Raja Ampat.' },
  { id: 'gal-2', category: 'island', title: 'Kepulauan Sorong dari Udara', location: 'Pulau Doom & Soop', image: '/src/assets/images/hero_sorong_islands_1794470898445.jpg', caption: 'Gugusan pulau eksotis di depan Kota Sorong.' },
  { id: 'gal-3', category: 'island', title: 'Snorkeling Pulau Um', location: 'Pulau Um & Jefman', image: '/src/assets/images/sorong_island_snorkeling_1794470900283.jpg', caption: 'Terumbu karang alami di perairan Sorong.' },
  { id: 'gal-4', category: 'city', title: 'City Tour & Dokumentasi Sorong', location: 'Tanjung Kasuari & Kota Sorong', image: '/src/assets/images/teman_jalan_sorong_1794470899954.jpg', caption: 'Jelajah sudut ikonik bersama pemandu travelerspapua.com.' },
  { id: 'gal-5', category: 'fishing', title: 'Fun Fishing / Mancing Sorong', location: 'Selat Dampier & Pulau Soop', image: '/src/assets/images/sorong_fun_fishing_1795791486142.jpg', caption: 'Serunya mancing ikan karang segar bersama kapten lokal.' },
];

export const guides = [
  { id: 'guide-1', name: 'Octovianus Kambu', role: 'Koordinator Open Trip Raja Ampat & Navigator Laut', experienceYears: 9, bio: 'Memandu rute Piaynemo, Telaga Bintang, Pasir Timbul & Arborek dengan aman dan nyaman.' },
  { id: 'guide-2', name: 'Yohanis "Anis" Mayor', role: 'Koordinator City Tour & Dokumentasi Lokal', experienceYears: 6, bio: 'Pemandu ramah yang siap memandu wisata sejarah, kuliner khas, dan dokumentasi di Sorong.' },
  { id: 'guide-3', name: 'Mikael Wanma', role: 'Pemandu Hopping Island & Kapten Fun Fishing', experienceYears: 7, bio: 'Ahli navigasi bahari Sorong Kepulauan dan titik spot mancing karang Selat Dampier.' },
];

export const defaultReviews = [
  {
    id: 'rev-1',
    name: 'Dimas Wicaksono',
    origin: 'Jakarta Selatan',
    packageTaken: 'City Tour Sorong + Dokumentasi',
    rating: 5,
    date: '3 November 2026',
    comment: 'Awalnya saya ragu mau ke mana pas transit 1 hari di Sorong sendirian. Untung nemu layanan City Tour di travelerspapua.com! Mas guide-nya super ramah dan dokumentasinya mantap.',
  },
  {
    id: 'rev-2',
    name: 'Sarah & Liam Miller',
    origin: 'Melbourne, Australia',
    packageTaken: 'Open Trip Raja Ampat',
    rating: 5,
    date: '28 Oktober 2026',
    comment: 'Seamless Open Trip Raja Ampat departing straight from Sorong! Piaynemo and Star Lagoon were breathtaking and Yenbuba snorkeling was unforgettable.',
  },
  {
    id: 'rev-3',
    name: 'Hendra Wijaya',
    origin: 'Makassar',
    packageTaken: 'Fun Fishing / Mancing',
    rating: 5,
    date: '2 Oktober 2026',
    comment: 'Spot mancing karang di sekitar Pulau Soop dan Jefman gacor banget! Dapat kerapu dan kakap merah segar langsung dibakar di tepi pantai.',
  },
];

export function buildCityTourDocHtml(lang = 'id') {
  const isId = lang !== 'en';
  const rows = [
    ['08.30 - 09.00 WIT', isId ? 'Penjemputan Hotel / Bandara DEO Sorong' : 'Pickup at Hotel / DEO Airport', 'Bandara DEO / Hotel Sorong'],
    ['09.15 - 10.30 WIT', isId ? 'Pagoda Sapta Ratna (Viewpoint 360°)' : 'Sapta Ratna Pagoda (360° Viewpoint)', 'Kampung Baru, Sorong Barat'],
    ['10.45 - 11.45 WIT', isId ? 'Monumen Tugu Minyak Sorong' : 'Sorong Oil Monument', 'Pusat Kota Sorong'],
    ['12.00 - 13.30 WIT', isId ? 'Makan Siang Papeda & Ikan Kuah Kuning' : 'Papeda & Yellow Snapper Lunch', 'Rumah Makan Khas Papua'],
    ['13.45 - 15.15 WIT', isId ? 'Pasar Tradisional Modern Rufei' : 'Rufei Modern Market', 'Distrik Sorong Barat'],
    ['15.30 - 16.45 WIT', isId ? 'Pusat Oleh-oleh Abon Gulung Hawaii' : 'Hawaii Beef Floss Bakery', 'Jl. Bubara No. 1, Sorong'],
    ['17.00 - 18.30 WIT', isId ? 'Tembok Berlin & Kelapa Bakar Sunset' : 'Berlin Wall & Sunset Coconut', 'Tepi Pantai Sorong'],
  ];

  return `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Itinerary City Tour Sorong - ${BRAND_NAME}</title></head>
<body style="font-family:Calibri,Arial,sans-serif;line-height:1.6;color:#1e293b;padding:24px;">
  <h1 style="color:#0f766e;">${isId ? 'ITINERARY RESMI CITY TOUR KOTA SORONG' : 'OFFICIAL SORONG CITY TOUR ITINERARY'}</h1>
  <p><strong>Operator:</strong> ${BRAND_NAME} | <strong>WhatsApp:</strong> ${WHATSAPP_PHONE}</p>
  <ul>
    ${rows.map(([time, title, loc]) => `<li><strong>${time}</strong> — ${title} <em>(${loc})</em></li>`).join('\n    ')}
  </ul>
</body>
</html>`;
}
