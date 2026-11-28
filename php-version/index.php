<?php
declare(strict_types=1);

require_once __DIR__ . '/data.php';

$lang = getCurrentLang();
$t = $translations[$lang];
$otherLang = $lang === 'id' ? 'en' : 'id';
$reviews = loadPhpReviews($defaultReviews);
?>
<!doctype html>
<html lang="<?= e($lang) ?>" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= e($t['title']) ?></title>
  <link rel="icon" type="image/jpeg" href="../public/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    h1, h2, h3, .font-display { font-family: 'Outfit', system-ui, sans-serif; }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col">
  <header class="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <a href="index.php?lang=<?= e($lang) ?>" class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-full bg-white p-0.5 overflow-hidden border border-slate-700">
          <img src="../public/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg" alt="Logo travelerspapua.com" class="w-full h-full object-cover" />
        </div>
        <span class="text-xl font-bold text-white font-display">travelerspapua<span class="text-teal-400">.com</span></span>
      </a>

      <nav class="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
        <a href="#paket-wisata" class="hover:text-white"><?= e($t['navPackages']) ?></a>
        <a href="#rekomendasi" class="hover:text-white"><?= e($t['navRecommendations']) ?></a>
        <a href="#galeri" class="hover:text-white"><?= e($t['navGallery']) ?></a>
        <a href="#ulasan" class="hover:text-white"><?= e($t['navReviews']) ?></a>
        <a href="#tentang-kami" class="hover:text-white"><?= e($t['navAbout']) ?></a>
      </nav>

      <div class="flex items-center gap-3">
        <a href="index.php?lang=<?= e($otherLang) ?>" class="px-2.5 py-1.5 text-xs font-semibold uppercase rounded-md border border-slate-700 bg-slate-900 text-slate-200">
          <?= e(strtoupper($lang)) ?>
        </a>
        <a href="https://wa.me/<?= e(WHATSAPP_INTL) ?>" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white">
          <?= e($t['navBookWA']) ?>
        </a>
      </div>
    </div>
  </header>

  <main class="flex-1">
    <section class="relative bg-slate-950 overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800">
      <div class="absolute inset-0 z-0 opacity-25">
        <img src="../src/assets/images/hero_sorong_islands_1794470898445.jpg" alt="Sorong Papua Barat Daya" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-4">Kota Sorong · Papua Barat Daya · Indonesia</div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display max-w-3xl">
          <span class="text-slate-300 font-light block text-xl sm:text-2xl mb-1"><?= e($t['heroSub']) ?></span>
          <span><?= e($t['heroMain']) ?></span>
        </h1>
        <p class="mt-5 text-base sm:text-lg text-white leading-relaxed max-w-2xl"><?= e($t['heroDesc']) ?></p>

        <div class="flex flex-wrap gap-3.5 mt-8 mb-12">
          <a href="#paket-wisata" class="px-5 py-3 text-sm font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white"><?= e($t['ctaExplore']) ?> →</a>
          <a href="https://wa.me/<?= e(WHATSAPP_INTL) ?>" target="_blank" rel="noopener noreferrer" class="px-5 py-3 text-sm font-medium rounded-lg border border-slate-700 bg-slate-900/80 text-slate-200"><?= e($t['ctaWA']) ?></a>
        </div>

        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6">
          <div class="text-xs font-semibold text-teal-400 uppercase tracking-wider"><?= e($t['qpTitle']) ?></div>
          <p class="text-xs text-slate-400 mt-0.5 mb-4"><?= e($t['qpSubtitle']) ?></p>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <a href="#paket-wisata" data-php-filter="rajaampat" class="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50">
              <span class="block text-xs font-bold text-teal-400">1. Open Trip Raja Ampat</span>
              <span class="text-[11px] text-slate-300 block mt-1">Piaynemo, Telaga Bintang &amp; Pasir Timbul</span>
            </a>
            <a href="#paket-wisata" data-php-filter="island" class="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50">
              <span class="block text-xs font-bold text-teal-400">2. Sorong Kepulauan / Hopping Island</span>
              <span class="text-[11px] text-slate-300 block mt-1">Doom, Soop, Jefman &amp; Um</span>
            </a>
            <a href="#paket-wisata" data-php-filter="city" class="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50">
              <span class="block text-xs font-bold text-teal-400">3. City Tour</span>
              <span class="text-[11px] text-slate-300 block mt-1">City Tour Sorong + Download Itinerary .DOC</span>
            </a>
            <a href="#paket-wisata" data-php-filter="fishing" class="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50">
              <span class="block text-xs font-bold text-teal-400">4. Fun Fishing / Mancing</span>
              <span class="text-[11px] text-slate-300 block mt-1">Spot Karang Sorong &amp; Selat Dampier</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="paket-wisata" class="py-16 sm:py-24 bg-slate-900/40 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">travelerspapua.com · Spot &amp; Paket Unggulan</div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display"><?= e($t['pkgTitle']) ?></h2>
        <p class="mt-3 text-sm text-slate-300 max-w-3xl mb-8"><?= e($t['pkgSubtitle']) ?></p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <?php foreach ($packages as $idx => $pkg): ?>
            <div data-pkg-card="<?= e($pkg['category']) ?>" data-pkg-index="<?= (int) $idx ?>" class="php-pkg-card cursor-pointer bg-slate-900 border border-slate-800 hover:border-teal-500/70 rounded-2xl overflow-hidden flex flex-col transition-all">
              <div class="h-64 w-full bg-slate-950 overflow-hidden">
                <img src="<?= e($pkg['image']) ?>" alt="<?= e($pkg['title'][$lang]) ?>" class="w-full h-full object-cover" />
              </div>
              <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 class="text-xl font-bold text-white"><?= e($pkg['title'][$lang]) ?></h3>
                  <p class="text-xs text-teal-400 font-medium mt-1"><?= e($pkg['tagline'][$lang]) ?></p>
                  <div class="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 text-base font-extrabold text-white">
                    Rp <?= e(number_format((int) $pkg['price'], 0, ',', '.')) ?>
                    <span class="text-xs font-normal text-slate-400"><?= e($pkg['unit'][$lang]) ?></span>
                  </div>
                  <p class="mt-3 text-xs sm:text-sm text-slate-300"><?= e($pkg['desc'][$lang]) ?></p>
                </div>
                <div class="flex items-center gap-3 pt-2 border-t border-slate-800">
                  <button type="button" class="flex-1 py-2.5 text-xs font-bold rounded-lg bg-slate-800 text-teal-300 border border-teal-500/30">
                    <?= $lang === 'id' ? 'Buka Detail (Pop-up)' : 'View Pop-up Details' ?>
                  </button>
                  <?php if (!empty($pkg['hasDoc'])): ?>
                    <a href="download-itinerary.php?lang=<?= e($lang) ?>" onclick="event.stopPropagation()" class="px-3 py-2.5 text-xs font-medium rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30">.DOC</a>
                  <?php endif; ?>
                </div>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <section id="rekomendasi" class="py-16 sm:py-20 bg-slate-950 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-white font-display mb-6"><?= e($t['recTitle']) ?></h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <?php foreach ($recommendations as $rec): ?>
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-1.5">
              <span class="text-[11px] font-semibold text-teal-400"><?= e($rec['cat']) ?></span>
              <h3 class="text-base font-bold text-white"><?= e($rec['name']) ?></h3>
              <p class="text-[11px] text-slate-400"><?= e($rec['loc']) ?></p>
              <p class="text-xs text-slate-300 pt-1"><?= e($rec['tip']) ?></p>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <section id="galeri" class="py-16 sm:py-20 bg-slate-900/40 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-white font-display mb-6"><?= e($t['galTitle']) ?></h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <?php foreach ($galleryItems as $item): ?>
            <div class="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
              <img src="<?= e($item['img']) ?>" alt="<?= e($item['title']) ?>" class="w-full h-52 object-cover" />
              <div class="p-4">
                <div class="text-[11px] text-amber-400 font-medium"><?= e($item['loc']) ?></div>
                <h3 class="text-sm font-bold text-white mt-0.5"><?= e($item['title']) ?></h3>
                <p class="text-xs text-slate-400 mt-1"><?= e($item['cap']) ?></p>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <section id="ulasan" class="py-16 sm:py-20 bg-slate-950 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-white font-display"><?= e($t['revTitle']) ?></h2>
        </div>

        <div id="php-reviews-grid" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <?php foreach (array_slice($reviews, 0, 6) as $rev): ?>
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
              <div class="flex items-center justify-between text-xs">
                <strong class="text-white"><?= e((string) $rev['name']) ?> (<?= e((string) $rev['origin']) ?>)</strong>
                <span class="text-amber-400"><?= str_repeat('★', max(1, min(5, (int) ($rev['rating'] ?? 5)))) ?></span>
              </div>
              <div class="text-[11px] text-teal-400"><?= e((string) $rev['packageTaken']) ?></div>
              <p class="text-xs text-slate-300 italic">“<?= e((string) $rev['comment']) ?>”</p>
            </div>
          <?php endforeach; ?>
        </div>

        <form id="php-review-form" class="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl space-y-3 text-xs">
          <h3 class="text-base font-bold text-white font-display">Kirim Ulasan Anda</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="name" type="text" required placeholder="Nama Lengkap *" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white" />
            <input name="origin" type="text" placeholder="Asal Kota / Negara" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="packageTaken" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white">
              <option value="Open Trip Raja Ampat">1. Open Trip Raja Ampat</option>
              <option value="Sorong Kepulauan / Hopping Island">2. Sorong Kepulauan / Hopping Island</option>
              <option value="City Tour Sorong + Dokumentasi">3. City Tour Sorong + Dokumentasi</option>
              <option value="Fun Fishing / Mancing">4. Fun Fishing / Mancing</option>
            </select>
            <select name="rating" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white">
              <option value="5">5 Bintang</option>
              <option value="4">4 Bintang</option>
              <option value="3">3 Bintang</option>
            </select>
          </div>
          <textarea name="comment" rows="3" required placeholder="Tulis pengalaman perjalanan Anda *" class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white"></textarea>
          <button type="submit" class="px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold">Kirim Ulasan</button>
        </form>
      </div>
    </section>

    <section id="tentang-kami" class="py-16 sm:py-24 bg-slate-900/60 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-slate-900 border border-teal-500/20 rounded-2xl p-6 sm:p-10 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div class="max-w-2xl">
            <span class="text-xs font-semibold text-teal-400 uppercase tracking-wider block mb-2">travelerspapua.com · Local Hospitality Pledge</span>
            <h2 class="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-display"><?= e($t['aboutQuote']) ?></h2>
            <p class="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed"><?= e($t['aboutDesc']) ?></p>
          </div>
          <div class="shrink-0 flex flex-col items-center p-4 rounded-2xl bg-slate-950/80 border border-teal-500/30">
            <div class="w-24 h-24 rounded-full bg-white p-1.5 overflow-hidden border border-slate-700 mb-2">
              <img src="../public/assets/aistudio/Gemini_Generated_Image_4hjvmh4hjvmh4hjv_e947e3ce.jpg" alt="Logo travelerspapua.com" class="w-full h-full object-cover" />
            </div>
            <span class="text-xs font-bold text-white">travelerspapua.com</span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <?php foreach ($guides as $g): ?>
            <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-2">
              <h4 class="text-sm font-bold text-white"><?= e($g['name']) ?></h4>
              <p class="text-[11px] text-teal-400 font-medium"><?= e($g['role']) ?></p>
              <p class="text-xs text-slate-300"><?= e($g['bio']) ?></p>
              <div class="text-[11px] text-amber-400 pt-2"><?= e($g['exp']) ?></div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>
  </main>

  <footer class="bg-slate-950 text-slate-400 py-10 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
      <div>© <?= date('Y') ?> travelerspapua.com · Kota Sorong, Papua Barat Daya · WA <?= e(WHATSAPP_PHONE) ?></div>
      <div>info@travelerspapua.com</div>
    </div>
  </footer>

  <!-- Package Detail Pop-up Modal -->
  <div id="php-pkg-modal" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="text-xs font-semibold text-teal-400 uppercase">travelerspapua.com</span>
          <h3 id="php-modal-title" class="text-2xl font-extrabold text-white font-display"></h3>
          <p id="php-modal-tagline" class="text-xs text-slate-300 mt-1"></p>
        </div>
        <button id="php-modal-close" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">✕</button>
      </div>
      <img id="php-modal-img" src="" alt="" class="w-full h-56 object-cover rounded-xl" />
      <div id="php-modal-price" class="text-lg font-extrabold text-teal-400"></div>
      <p id="php-modal-desc" class="text-xs sm:text-sm text-slate-300"></p>
      <ul id="php-modal-highlights" class="space-y-1 text-xs text-slate-300 list-disc pl-5"></ul>
      <div class="pt-4 border-t border-slate-800 flex items-center justify-between">
        <a id="php-modal-doc" href="download-itinerary.php?lang=<?= e($lang) ?>" class="hidden px-4 py-2 text-xs font-semibold rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">Download .DOC</a>
        <a id="php-modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 text-xs font-bold rounded-lg bg-teal-600 text-white">Pesan via WhatsApp</a>
      </div>
    </div>
  </div>

  <script>
    const PHP_LANG = <?= json_encode($lang, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
    const PHP_PACKAGES = <?= json_encode($packages, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;

    document.querySelectorAll('.php-pkg-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-pkg-index'));
        const pkg = PHP_PACKAGES[idx];
        if (!pkg) return;
        document.getElementById('php-modal-title').textContent = pkg.title[PHP_LANG];
        document.getElementById('php-modal-tagline').textContent = pkg.tagline[PHP_LANG];
        document.getElementById('php-modal-img').src = pkg.image;
        document.getElementById('php-modal-price').textContent = 'Rp ' + new Intl.NumberFormat('id-ID').format(pkg.price) + ' ' + pkg.unit[PHP_LANG];
        document.getElementById('php-modal-desc').textContent = pkg.desc[PHP_LANG];
        const ul = document.getElementById('php-modal-highlights');
        ul.replaceChildren();
        pkg.highlights[PHP_LANG].forEach((hl) => {
          const li = document.createElement('li');
          li.textContent = hl;
          ul.appendChild(li);
        });
        const docLink = document.getElementById('php-modal-doc');
        docLink.classList.toggle('hidden', !pkg.hasDoc);
        document.getElementById('php-modal-wa').href = 'https://wa.me/6282398581997?text=' + encodeURIComponent('Halo travelerspapua.com, saya tertarik memesan ' + pkg.title[PHP_LANG]);
        const modal = document.getElementById('php-pkg-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      });
    });

    document.getElementById('php-modal-close')?.addEventListener('click', () => {
      const modal = document.getElementById('php-pkg-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });

    document.getElementById('php-review-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const payload = Object.fromEntries(fd.entries());
      const res = await fetch('api-reviews.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        window.location.reload();
      }
    });
  </script>
</body>
</html>
