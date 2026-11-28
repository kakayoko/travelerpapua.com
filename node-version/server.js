import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRAND_NAME,
  WHATSAPP_PHONE,
  tourPackages,
  recommendations,
  galleryItems,
  guides,
  defaultReviews,
  buildCityTourDocHtml,
} from './data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const HTML_DIR = path.resolve(WORKSPACE_ROOT, 'html-version');
const SRC_ASSETS_DIR = path.resolve(WORKSPACE_ROOT, 'src', 'assets');
const PUBLIC_ASSETS_DIR = path.resolve(WORKSPACE_ROOT, 'public', 'assets');
const STORAGE_DIR = path.resolve(__dirname, 'storage');
const REVIEWS_FILE = path.resolve(STORAGE_DIR, 'reviews.json');

const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY_BYTES = 64 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

async function ensureReviewsStore() {
  await fs.mkdir(STORAGE_DIR, { recursive: true });
  try {
    await fs.access(REVIEWS_FILE);
  } catch {
    await fs.writeFile(REVIEWS_FILE, JSON.stringify(defaultReviews, null, 2), 'utf8');
  }
}

async function readReviews() {
  await ensureReviewsStore();
  try {
    const raw = await fs.readFile(REVIEWS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultReviews;
  } catch {
    return defaultReviews;
  }
}

async function writeReviews(reviews) {
  await ensureReviewsStore();
  await fs.writeFile(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf8');
}

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function sanitizeText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function serveSafeFile(res, baseDir, relativePath) {
  const normalizedRel = relativePath.replace(/^\/+/, '');
  const resolved = path.resolve(baseDir, normalizedRel);
  if (resolved !== baseDir && !resolved.startsWith(baseDir + path.sep)) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }
  try {
    const data = await fs.readFile(resolved);
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    });
    res.end(data);
  } catch {
    sendJson(res, 404, { error: 'Not found' });
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = reqUrl.pathname;
    const method = (req.method || 'GET').toUpperCase();

    if (method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true, service: 'travelerspapua-node-standalone', brand: BRAND_NAME });
      return;
    }

    if (method === 'GET' && pathname === '/api/packages') {
      const category = reqUrl.searchParams.get('category') || 'all';
      const items =
        category === 'all'
          ? tourPackages
          : tourPackages.filter((pkg) => pkg.category === category);
      sendJson(res, 200, { packages: items, whatsapp: WHATSAPP_PHONE });
      return;
    }

    if (method === 'GET' && pathname === '/api/recommendations') {
      sendJson(res, 200, { recommendations });
      return;
    }

    if (method === 'GET' && pathname === '/api/gallery') {
      sendJson(res, 200, { gallery: galleryItems });
      return;
    }

    if (method === 'GET' && pathname === '/api/guides') {
      sendJson(res, 200, { guides });
      return;
    }

    if (method === 'GET' && pathname === '/api/reviews') {
      const reviews = await readReviews();
      sendJson(res, 200, { reviews });
      return;
    }

    if (method === 'POST' && pathname === '/api/reviews') {
      let body;
      try {
        body = await readJsonBody(req);
      } catch (err) {
        if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
          sendJson(res, 413, { error: 'Payload too large.' });
          return;
        }
        sendJson(res, 400, { error: 'Invalid JSON payload.' });
        return;
      }

      const name = sanitizeText(body?.name, 80);
      const origin = sanitizeText(body?.origin, 80) || 'Wisatawan';
      const packageTaken = sanitizeText(body?.packageTaken, 100) || 'City Tour Sorong + Dokumentasi';
      const comment = sanitizeText(body?.comment, 1000);
      const rawRating = Number(body?.rating);
      const rating = Number.isInteger(rawRating) && rawRating >= 1 && rawRating <= 5 ? rawRating : 5;
      const lang = body?.lang === 'en' ? 'en' : 'id';

      if (!name || !comment) {
        sendJson(res, 400, { error: 'Name and comment are required.' });
        return;
      }

      const newReview = {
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
      };

      const existing = await readReviews();
      const updated = [newReview, ...existing].slice(0, 100);
      await writeReviews(updated);
      sendJson(res, 201, { review: newReview, reviews: updated });
      return;
    }

    if (method === 'GET' && pathname === '/api/itinerary-doc') {
      const lang = reqUrl.searchParams.get('lang') === 'en' ? 'en' : 'id';
      const html = buildCityTourDocHtml(lang);
      res.writeHead(200, {
        'Content-Type': 'application/msword; charset=utf-8',
        'Content-Disposition': `attachment; filename="ITINERARY_CITY_TOUR_SORONG_${lang.toUpperCase()}.doc"`,
      });
      res.end(html);
      return;
    }

    if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
      await serveSafeFile(res, HTML_DIR, 'index.html');
      return;
    }

    if (method === 'GET' && pathname === '/app.js') {
      await serveSafeFile(res, HTML_DIR, 'app.js');
      return;
    }

    if (method === 'GET' && pathname.startsWith('/src/assets/')) {
      await serveSafeFile(res, SRC_ASSETS_DIR, pathname.slice('/src/assets/'.length));
      return;
    }

    if (method === 'GET' && pathname.startsWith('/public/assets/')) {
      await serveSafeFile(res, PUBLIC_ASSETS_DIR, pathname.slice('/public/assets/'.length));
      return;
    }

    if (method === 'GET' && pathname.startsWith('/assets/')) {
      await serveSafeFile(res, PUBLIC_ASSETS_DIR, pathname.slice('/assets/'.length));
      return;
    }

    sendJson(res, 404, { error: 'Route not found' });
  } catch (err) {
    console.error('Server error:', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: 'Internal server error' });
    }
  }
});

await ensureReviewsStore();
server.listen(PORT, '0.0.0.0', () => {
  console.log(`${BRAND_NAME} standalone Node.js server listening on http://localhost:${PORT}`);
});
