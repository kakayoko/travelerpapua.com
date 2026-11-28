import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const REVIEWS_FILE = path.resolve(DATA_DIR, 'reviews.json');

interface ReviewRecord {
  id: string;
  name: string;
  origin: string;
  packageTaken: string;
  rating: number;
  date: string;
  comment: string;
  avatarSeed: string;
}

const DEFAULT_REVIEWS: ReviewRecord[] = [
  {
    id: 'rev-1',
    name: 'Dimas Wicaksono',
    origin: 'Jakarta Selatan',
    packageTaken: 'City Tour Sorong + Dokumentasi',
    rating: 5,
    date: '3 November 2026',
    comment:
      'Awalnya saya ragu mau ke mana pas transit 1 hari di Sorong sendirian. Untung nemu layanan City Tour di travelerspapua.com! Mas guide-nya super ramah, diajak nyobain papeda ikan kuah kuning paling enak dan kelapa bakar di Tembok Berlin. Dikasih banyak cerita sejarah Sorong & dibantuin foto-foto estetik.',
    avatarSeed: 'Dimas',
  },
  {
    id: 'rev-2',
    name: 'Sarah & Liam Miller',
    origin: 'Melbourne, Australia',
    packageTaken: 'Open Trip Raja Ampat',
    rating: 5,
    date: '28 Oktober 2026',
    comment:
      'Seamless Open Trip Raja Ampat departing straight from Sorong! Piaynemo and Star Lagoon were breathtaking, the speedboat crew was super attentive, and the snorkeling at Yenbuba jetty was unforgettable.',
    avatarSeed: 'Sarah',
  },
  {
    id: 'rev-3',
    name: 'Ratna Kusuma Dewi',
    origin: 'Surabaya, Jawa Timur',
    packageTaken: 'Sorong Kepulauan / Hopping Island',
    rating: 5,
    date: '15 Oktober 2026',
    comment:
      'Rombongan kantor kami ambil paket Sorong Kepulauan. Naik becak unik di Pulau Doom seru banget, arsitektur kolonialnya keren. Terus pas nyebrang ke Pulau Um kaget lihat ribuan kelelawar di atas pohon dan karang snorkelingnya jernih banget.',
    avatarSeed: 'Ratna',
  },
  {
    id: 'rev-4',
    name: 'Hendra Wijaya',
    origin: 'Makassar',
    packageTaken: 'Fun Fishing / Mancing',
    rating: 5,
    date: '2 Oktober 2026',
    comment:
      'Spot mancing karang di sekitar Pulau Soop dan Jefman gacor banget! Dapat kerapu dan kakap merah segar langsung dibakar di tepi pantai. Kapten perahunya ramah dan paham titik arus ikan.',
    avatarSeed: 'Hendra',
  },
  {
    id: 'rev-5',
    name: 'Helena Vance',
    origin: 'Amsterdam, Netherlands',
    packageTaken: 'City Tour Sorong + Dokumentasi',
    rating: 5,
    date: '20 September 2026',
    comment:
      'Great organized tour around historical Sorong. Visiting the local viewpoints and tasting fresh local food was wonderful. The downloadable itinerary was clear and accurate. Excellent local insight.',
    avatarSeed: 'Helena',
  },
];

async function ensureDataStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(REVIEWS_FILE);
  } catch {
    await fs.writeFile(REVIEWS_FILE, JSON.stringify(DEFAULT_REVIEWS, null, 2), 'utf8');
  }
}

async function readReviews(): Promise<ReviewRecord[]> {
  await ensureDataStore();
  try {
    const raw = await fs.readFile(REVIEWS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}

async function writeReviews(reviews: ReviewRecord[]): Promise<void> {
  await ensureDataStore();
  await fs.writeFile(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf8');
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function buildCityTourDocHtml(lang: 'id' | 'en'): string {
  const isId = lang === 'id';
  const schedule = [
    {
      time: '08.30 - 09.00 WIT',
      title: isId ? 'Penjemputan Hotel / Bandara DEO Sorong' : 'Pickup at Hotel / Domine Eduard Osok (DEO) Airport',
      desc: isId
        ? 'Tim pemandu travelerspapua.com menjemput Anda dengan kendaraan ber-AC yang nyaman. Briefing singkat perjalanan dan cek kesiapan barang bawaan.'
        : 'travelerspapua.com guide team meets you with a comfortable air-conditioned vehicle. Brief trip orientation and gear check.',
      location: 'Bandara DEO / Hotel di Kota Sorong',
    },
    {
      time: '09.15 - 10.30 WIT',
      title: isId ? 'Pagoda Sapta Ratna (Viewpoint Kota & Pelabuhan)' : 'Sapta Ratna Pagoda (360 Overlook & Photo Stop)',
      desc: isId
        ? 'Mendaki ke vihara di atas bukit Kampung Baru. Menikmati pemandangan lepas ke arah Selat Dampier, Pulau Doom, dan Pelabuhan Sorong.'
        : 'Climb up the serene hilltop temple in Kampung Baru. Admire uninterrupted panoramic views of Dampier Strait, Doom Island, and the harbor.',
      location: 'Kampung Baru, Sorong Barat',
    },
    {
      time: '10.45 - 11.45 WIT',
      title: isId ? 'Monumen Tugu Minyak Sorong & Sejarah NNGPM' : 'Sorong Oil Monument & Dutch Colonial Oil History',
      desc: isId
        ? 'Mengenal sejarah awal mula Kota Sorong sebagai pusat pengeboran minyak bumi pertama di tanah Papua sejak tahun 1935.'
        : 'Learn the foundational history of Sorong as the pioneer oil drilling hub of Papua founded in 1935.',
      location: 'Pusat Kota Sorong',
    },
    {
      time: '12.00 - 13.30 WIT',
      title: isId ? 'Makan Siang Khas: Papeda & Ikan Kuah Kuning' : 'Authentic Lunch: Papeda & Yellow Snapper Broth',
      desc: isId
        ? 'Mencicipi kuliner khas Papua yang otentik: papeda sagu hangat dengan ikan kakap kuah kuning rempah dan sambal colo-colo.'
        : 'Taste the quintessential Papuan meal: warm sago papeda paired with yellow herb snapper broth and colo-colo chili sambal.',
      location: 'Rumah Makan Khas Papua Sorong',
    },
    {
      time: '13.45 - 15.15 WIT',
      title: isId ? 'Pasar Tradisional Modern Rufei' : 'Rufei Modern Traditional Market',
      desc: isId
        ? 'Sentra kerajinan tas Noken rajutan mama-mama Papua, buah merah khas, sirih pinang, dan minyak kayu putih asli.'
        : 'Explore handmade indigenous Noken string bags woven by local Papuan artisans, indigenous red fruit oil, and local crafts.',
      location: 'Distrik Sorong Barat',
    },
    {
      time: '15.30 - 16.45 WIT',
      title: isId ? 'Pusat Oleh-oleh Abon Gulung Hawaii Sorong' : 'Hawaii Beef Floss Roll Souvenir Bakery',
      desc: isId
        ? 'Belanja oleh-oleh roti abon gulung legendaris dengan kemasan kotak aman untuk bagasi pesawat.'
        : 'Shop the legendary Sorong beef floss pastry rolls packed fresh in airline-approved carton boxes.',
      location: 'Jl. Bubara No. 1, Sorong',
    },
    {
      time: '17.00 - 18.30 WIT',
      title: isId ? 'Tembok Berlin & Kelapa Bakar Rempah Sunset' : 'Berlin Wall Promenade & Roasted Herbal Coconut Sunset',
      desc: isId
        ? 'Menikmati angin sore di tepian tanggul laut Tembok Berlin bersama kelapa bakar rempah dan sunset keemasan.'
        : 'Conclude the day along the coastal Berlin Wall promenade with roasted herbal coconut and a vibrant sunset.',
      location: 'Tembok Berlin, Tepi Pantai Sorong',
    },
    {
      time: '18.30 - 19.00 WIT',
      title: isId ? 'Pengantaran Kembali ke Hotel / Bandara' : 'Drop-off Back at Hotel or Airport',
      desc: isId
        ? 'Perjalanan selesai dengan selamat, penuh kenangan indah di Kota Sorong.'
        : 'Safe return drop-off at your hotel or DEO airport with wonderful memories of Sorong City.',
      location: 'Hotel / DEO Airport Sorong',
    },
  ];

  return `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset="utf-8">
<title>Itinerary Resmi City Tour Kota Sorong - travelerspapua.com</title>
<style>
  body { font-family: 'Calibri', 'Arial', sans-serif; line-height: 1.6; color: #1e293b; padding: 20px; }
  h1 { color: #0f766e; border-bottom: 2px solid #0f766e; padding-bottom: 8px; }
  h2 { color: #0f172a; margin-top: 25px; }
  .header-box { background: #f1f5f9; padding: 15px; border-left: 4px solid #0f766e; margin-bottom: 20px; }
  .schedule-item { margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid #e2e8f0; }
  .time { font-weight: bold; color: #d97706; }
  .location { font-size: 12px; color: #64748b; font-style: italic; }
  .tips-box { background: #fef3c7; padding: 12px; border: 1px solid #fde68a; margin-top: 25px; border-radius: 6px; }
  .contact-footer { margin-top: 35px; padding-top: 15px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569; }
</style>
</head>
<body>
  <h1>${isId ? 'ITINERARY RESMI CITY TOUR KOTA SORONG' : 'OFFICIAL SORONG CITY TOUR ITINERARY'}</h1>
  <div class="header-box">
    <strong>Operator:</strong> travelerspapua.com<br>
    <strong>WhatsApp:</strong> 082398581997<br>
    <strong>${isId ? 'Durasi' : 'Duration'}:</strong> 1 ${isId ? 'Hari Penuh' : 'Full Day'} (08.30 - 19.00 WIT)<br>
    <strong>${isId ? 'Lokasi' : 'Location'}:</strong> Kota Sorong, Papua Barat Daya<br>
    <strong>${isId ? 'Layanan Tambahan' : 'Add-ons'}:</strong> Dokumentasi Foto/Video
  </div>
  <h2>${isId ? 'Rundown & Jadwal Perjalanan:' : 'Complete Trip Schedule:'}</h2>
  ${schedule
    .map(
      (item) => `
    <div class="schedule-item">
      <div class="time">${item.time}</div>
      <h3 style="margin: 4px 0; color: #0f172a;">${item.title}</h3>
      <div class="location">${isId ? 'Lokasi' : 'Location'}: ${item.location}</div>
      <p style="margin: 6px 0 0 0;">${item.desc}</p>
    </div>`
    )
    .join('')}
  <div class="contact-footer">
    <strong>travelerspapua.com</strong> — Platform Resmi Wisata & Pemandu Lokal Kota Sorong.<br>
    WhatsApp: 082398581997 | Website: travelerspapua.com
  </div>
</body>
</html>`;
}

async function startServer() {
  await ensureDataStore();
  const app = express();

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'travelerspapua-node-api' });
  });

  app.get('/api/reviews', async (_req: Request, res: Response) => {
    const reviews = await readReviews();
    res.json({ reviews });
  });

  app.post('/api/reviews', async (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 80);
    const origin = sanitizeText(req.body?.origin, 80) || 'Wisatawan';
    const packageTaken = sanitizeText(req.body?.packageTaken, 100) || 'City Tour Sorong';
    const comment = sanitizeText(req.body?.comment, 1000);
    const rawRating = Number(req.body?.rating);
    const rating = Number.isInteger(rawRating) && rawRating >= 1 && rawRating <= 5 ? rawRating : 5;
    const lang = req.body?.lang === 'en' ? 'en' : 'id';

    if (!name || !comment) {
      res.status(400).json({ error: 'Name and comment are required.' });
      return;
    }

    const newReview: ReviewRecord = {
      id: `rev-${Date.now()}`,
      name,
      origin,
      packageTaken,
      rating,
      date: new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      comment,
      avatarSeed: name,
    };

    const existing = await readReviews();
    const updated = [newReview, ...existing].slice(0, 100);
    await writeReviews(updated);
    res.status(201).json({ review: newReview, reviews: updated });
  });

  app.get('/api/itinerary-doc', (req: Request, res: Response) => {
    const lang: 'id' | 'en' = req.query.lang === 'en' ? 'en' : 'id';
    const docHtml = buildCityTourDocHtml(lang);
    res.setHeader('Content-Type', 'application/msword; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="ITINERARY_CITY_TOUR_SORONG_${lang.toUpperCase()}.doc"`
    );
    res.send(docHtml);
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`travelerspapua.com React + Node.js server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
