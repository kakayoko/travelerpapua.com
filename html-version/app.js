(() => {
  const WHATSAPP_INTL = '6282398581997';
  let currentLang = 'id';
  let activeCategory = 'all';
  let recOffset = 0;
  let galIndex = 0;
  let revOffset = 0;

  const packages = [
    {
      id: 'open-trip-raja-ampat',
      category: 'rajaampat',
      title: { id: '1. Open Trip Raja Ampat', en: '1. Raja Ampat Open Trip' },
      tagline: { id: 'Piaynemo, Telaga Bintang, Pasir Timbul & Arborek', en: 'Piaynemo, Star Lagoon, Pasir Timbul & Arborek' },
      price: 1750000,
      unit: { id: 'per orang (Speedboat PP)', en: 'per person (Speedboat Round-Trip)' },
      image: '../src/assets/images/raja_ampat_piaynemo_1795791484928.jpg',
      desc: {
        id: 'Jelajahi gugusan karst Piaynemo, Telaga Bintang, Pasir Timbul, dan spot snorkeling Arborek berangkat langsung dari Pelabuhan Sorong.',
        en: 'Explore Piaynemo karst islands, Star Lagoon, Pasir Timbul sandbar, and Arborek snorkeling departing straight from Sorong Harbor.',
      },
      highlights: {
        id: ['Puncak Karst Piaynemo & Telaga Bintang', 'Pasir Timbul & Snorkeling Yenbuba/Arborek', 'Tersedia paket menginap 3H2M via WA 082398581997'],
        en: ['Piaynemo Viewpoint & Star Lagoon', 'Pasir Timbul & Yenbuba/Arborek Snorkeling', '3D2N overnight options via WA 082398581997'],
      },
    },
    {
      id: 'sorong-kepulauan',
      category: 'island',
      title: { id: '2. Sorong Kepulauan / Hopping Island', en: '2. Sorong Islands / Island Hopping' },
      tagline: { id: 'Pulau Doom, Pulau Soop, Pulau Jefman & Pulau Um', en: 'Doom, Soop, Jefman & Um Islands' },
      price: 200000,
      unit: { id: 'per pax (min 10pax)', en: 'per pax (min 10pax)' },
      image: '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg',
      desc: {
        id: 'Paket snorkeling dan foto-foto jelajah 4 pulau eksotis di depan Kota Sorong termasuk Pulau Doom kolonial dan Pulau Um.',
        en: 'Snorkeling and photo hopping trip across 4 exotic islands facing Sorong including colonial Doom Island and Um Island.',
      },
      highlights: {
        id: ['Snorkeling terumbu karang jernih', 'Sejarah kota tua Pulau Doom & ribuan kelelawar Pulau Um', 'Termasuk dokumentasi foto'],
        en: ['Crystal-clear reef snorkeling', 'Doom Island colonial town & Um Island bats', 'Photo documentation included'],
      },
    },
    {
      id: 'city-tour-sorong',
      category: 'city',
      title: { id: '3. City Tour Sorong + Dokumentasi', en: '3. Sorong City Tour + Documentation' },
      tagline: { id: 'Pagoda Sapta Ratna, Tembok Berlin, Pasar Rufei & Abon Hawaii', en: 'Sapta Ratna, Berlin Wall, Rufei Market & Hawaii Rolls' },
      price: 250000,
      unit: { id: 'per orang (File Itinerary .DOC)', en: 'per person (.DOC Itinerary)' },
      image: '../src/assets/images/teman_jalan_sorong_1794470899954.jpg',
      hasDoc: true,
      desc: {
        id: 'Keliling ikon Kota Sorong lengkap dengan dokumentasi perjalanan dan file itinerary resmi yang dapat didownload (.doc).',
        en: 'Explore Sorong City icons with travel documentation and a downloadable .doc itinerary.',
      },
      highlights: {
        id: ['Pagoda Sapta Ratna & Monumen Sorong', 'Belanja Abon Gulung Hawaii & Pasar Rufei', 'File Itinerary format .doc siap download'],
        en: ['Sapta Ratna Pagoda & Sorong Monument', 'Hawaii Beef Rolls & Rufei Market', 'Downloadable .doc itinerary'],
      },
    },
    {
      id: 'fun-fishing-mancing',
      category: 'fishing',
      title: { id: '4. Fun Fishing / Mancing', en: '4. Fun Fishing / Sea Angling' },
      tagline: { id: 'Spot Karang Pulau Soop, Jefman & Selat Dampier', en: 'Coral Reefs of Soop, Jefman & Dampier Strait' },
      price: 450000,
      unit: { id: 'per orang (Half / Full Day)', en: 'per person (Half / Full Day)' },
      image: '../src/assets/images/sorong_fun_fishing_1795791486142.jpg',
      desc: {
        id: 'Seru-seruan mancing ikan karang segar di perairan Sorong bersama kapten lokal, lengkap dengan perahu, umpan, dan opsi bakar ikan di pulau.',
        en: 'Enjoy reef fishing in clear Sorong waters with a local captain, including boat, fresh bait, and optional beachfront fish BBQ.',
      },
      highlights: {
        id: ['Spot kakap merah, kerapu & kuwe', 'Perahu, kapten lokal & umpan segar', 'Opsi bakar ikan segar langsung di pantai'],
        en: ['Red snapper, grouper & trevally spots', 'Boat, local captain & fresh bait', 'Optional fresh beachfront fish BBQ'],
      },
    },
  ];

  const recommendations = [
    { name: 'Roti Abon Gulung Hawaii Sorong', cat: 'Kuliner Khas', loc: 'Jl. Bubara No. 1, Sorong', tip: 'Beli sebelum sore agar pilihan rasa original, keju, dan tuna masih lengkap.' },
    { name: 'Papeda & Ikan Kuah Kuning', cat: 'Kuliner Khas', loc: 'Jl. Sam Ratulangi / Kampung Baru', tip: 'Sajikan hangat dengan sambal colo-colo dan sayur bunga pepaya.' },
    { name: 'Kelapa Bakar Rempah Tembok Berlin', cat: 'Kuliner & Hangout', loc: 'Tanggul Tembok Berlin', tip: 'Nikmati sore hari sambil menatap siluet Pulau Doom saat sunset.' },
    { name: 'Pulau Doom (Kota Tua)', cat: 'Sejarah', loc: '10 menit dari Pelabuhan Rakyat', tip: 'Keliling pulau naik becak unik khas Pulau Doom.' },
    { name: 'Pagoda Sapta Ratna', cat: 'Sejarah & Viewpoint', loc: 'Bukit Kampung Baru', tip: 'Spot foto 360 derajat terbaik menghadap Pelabuhan Sorong.' },
    { name: 'Pantai Tanjung Kasuari', cat: 'Alam & Pantai', loc: 'Distrik Sorong Barat', tip: 'Pasir putih bersih dengan ombak tenang, cocok untuk piknik sore.' },
  ];

  const galleryItems = [
    { title: 'Puncak Karst Piaynemo Raja Ampat', loc: 'Piaynemo & Telaga Bintang', img: '../src/assets/images/raja_ampat_piaynemo_1795791484928.jpg', cap: 'Gugusan pulau batu kapur dan laguna toska Raja Ampat.' },
    { title: 'Kepulauan Sorong dari Udara', loc: 'Pulau Doom & Soop', img: '../src/assets/images/hero_sorong_islands_1794470898445.jpg', cap: 'Gugusan pulau eksotis di depan Kota Sorong.' },
    { title: 'Snorkeling Pulau Um', loc: 'Pulau Um & Jefman', img: '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg', cap: 'Terumbu karang alami di perairan Sorong.' },
    { title: 'City Tour & Dokumentasi Sorong', loc: 'Tanjung Kasuari & Kota Sorong', img: '../src/assets/images/teman_jalan_sorong_1794470899954.jpg', cap: 'Jelajah sudut ikonik bersama pemandu travelerspapua.com.' },
    { title: 'Fun Fishing / Mancing Sorong', loc: 'Selat Dampier & Pulau Soop', img: '../src/assets/images/sorong_fun_fishing_1795791486142.jpg', cap: 'Serunya mancing ikan karang segar bersama kapten lokal.' },
  ];

  const guides = [
    { name: 'Octovianus Kambu', role: 'Koordinator Open Trip Raja Ampat & Navigator Laut', exp: '9 Tahun Pengalaman', bio: 'Memandu rute Piaynemo, Telaga Bintang, Pasir Timbul & Arborek dengan aman dan nyaman.' },
    { name: 'Yohanis "Anis" Mayor', role: 'Koordinator City Tour & Dokumentasi Lokal', exp: '6 Tahun Pengalaman', bio: 'Pemandu ramah yang siap memandu wisata sejarah, kuliner khas, dan dokumentasi di Sorong.' },
    { name: 'Mikael Wanma', role: 'Pemandu Hopping Island & Kapten Fun Fishing', exp: '7 Tahun Pengalaman', bio: 'Ahli navigasi bahari Sorong Kepulauan dan titik spot mancing karang Selat Dampier.' },
  ];

  const defaultReviews = [
    { name: 'Dimas Wicaksono', origin: 'Jakarta', pkg: 'City Tour Sorong + Dokumentasi', rating: 5, comment: 'Pelayanan travelerspapua.com sangat ramah, dibantu kulineran papeda dan dokumentasi keren!' },
    { name: 'Sarah & Liam', origin: 'Melbourne', pkg: 'Open Trip Raja Ampat', rating: 5, comment: 'Seamless Open Trip Raja Ampat from Sorong! Piaynemo and Yenbuba snorkeling were unforgettable.' },
    { name: 'Hendra Wijaya', origin: 'Makassar', pkg: 'Fun Fishing / Mancing', rating: 5, comment: 'Spot mancing karang di Pulau Soop & Jefman gacor banget, langsung bakar ikan segar di pantai!' },
  ];

  let reviews = [];
  try {
    const saved = localStorage.getItem('travelerspapua_html_reviews');
    reviews = saved ? JSON.parse(saved) : defaultReviews;
  } catch {
    reviews = defaultReviews;
  }

  function formatRp(num) {
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(num);
  }

  function renderPackages() {
    const filterBar = document.getElementById('pkg-filter-bar');
    const grid = document.getElementById('pkg-grid');
    if (!filterBar || !grid) return;

    const tabs = [
      { id: 'all', label: currentLang === 'id' ? 'Semua Paket' : 'All Packages' },
      { id: 'rajaampat', label: '1. Open Trip Raja Ampat' },
      { id: 'island', label: '2. Sorong Kepulauan / Hopping Island' },
      { id: 'city', label: '3. City Tour' },
      { id: 'fishing', label: '4. Fun Fishing / Mancing' },
    ];

    filterBar.replaceChildren();
    tabs.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = tab.label;
      btn.className = `px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
        activeCategory === tab.id ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
      }`;
      btn.addEventListener('click', () => {
        activeCategory = tab.id;
        renderPackages();
      });
      filterBar.appendChild(btn);
    });

    grid.replaceChildren();
    const list = packages.filter((p) => activeCategory === 'all' || p.category === activeCategory);
    list.forEach((pkg) => {
      const card = document.createElement('div');
      card.className = 'cursor-pointer bg-slate-900 border border-slate-800 hover:border-teal-500/70 rounded-2xl overflow-hidden flex flex-col transition-all';
      card.addEventListener('click', () => openPackageModal(pkg));

      const imgWrap = document.createElement('div');
      imgWrap.className = 'relative h-60 w-full bg-slate-950';
      const img = document.createElement('img');
      img.src = pkg.image;
      img.alt = pkg.title[currentLang];
      img.className = 'w-full h-full object-cover';
      imgWrap.appendChild(img);

      const body = document.createElement('div');
      body.className = 'p-6 flex-1 flex flex-col justify-between space-y-4';

      const title = document.createElement('h3');
      title.className = 'text-xl font-bold text-white';
      title.textContent = pkg.title[currentLang];

      const tag = document.createElement('p');
      tag.className = 'text-xs text-teal-400 font-medium';
      tag.textContent = pkg.tagline[currentLang];

      const price = document.createElement('div');
      price.className = 'p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-extrabold text-white';
      price.textContent = `${formatRp(pkg.price)} · ${pkg.unit[currentLang]}`;

      const desc = document.createElement('p');
      desc.className = 'text-xs sm:text-sm text-slate-300';
      desc.textContent = pkg.desc[currentLang];

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full py-2.5 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30';
      btn.textContent = currentLang === 'id' ? 'Buka Detail (Pop-up)' : 'View Pop-up Details';

      body.append(title, tag, price, desc, btn);
      card.append(imgWrap, body);
      grid.appendChild(card);
    });
  }

  function openPackageModal(pkg) {
    const modal = document.getElementById('pkg-modal');
    if (!modal) return;
    document.getElementById('modal-pkg-title').textContent = pkg.title[currentLang];
    document.getElementById('modal-pkg-tagline').textContent = pkg.tagline[currentLang];
    document.getElementById('modal-pkg-img').src = pkg.image;
    document.getElementById('modal-pkg-price').textContent = `${formatRp(pkg.price)} ${pkg.unit[currentLang]}`;
    document.getElementById('modal-pkg-desc').textContent = pkg.desc[currentLang];

    const ul = document.getElementById('modal-pkg-highlights');
    ul.replaceChildren();
    pkg.highlights[currentLang].forEach((hl) => {
      const li = document.createElement('li');
      li.textContent = hl;
      ul.appendChild(li);
    });

    const docBtn = document.getElementById('modal-btn-doc');
    if (pkg.hasDoc) {
      docBtn.classList.remove('hidden');
    } else {
      docBtn.classList.add('hidden');
    }

    const waMsg = `Halo travelerspapua.com, saya tertarik memesan ${pkg.title[currentLang]}. Mohon info jadwal tersedia.`;
    document.getElementById('modal-pkg-wa').href = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(waMsg)}`;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function downloadCityTourDoc() {
    const html = `<html><head><meta charset="utf-8"><title>Itinerary City Tour Sorong - travelerspapua.com</title></head><body><h1>ITINERARY RESMI CITY TOUR KOTA SORONG</h1><p><strong>Operator:</strong> travelerspapua.com | <strong>WhatsApp:</strong> 082398581997</p><ul><li>08.30 WIT: Penjemputan Bandara DEO / Hotel</li><li>09.15 WIT: Pagoda Sapta Ratna</li><li>10.45 WIT: Monumen Tugu Minyak Sorong</li><li>12.00 WIT: Makan Siang Papeda & Ikan Kuah Kuning</li><li>13.45 WIT: Pasar Tradisional Modern Rufei</li><li>15.30 WIT: Oleh-oleh Abon Gulung Hawaii</li><li>17.00 WIT: Tembok Berlin & Kelapa Bakar Sunset</li></ul></body></html>`;
    const blob = new Blob([html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ITINERARY_CITY_TOUR_SORONG_${currentLang.toUpperCase()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function renderRecommendations() {
    const track = document.getElementById('rec-track');
    if (!track) return;
    track.replaceChildren();
    for (let i = 0; i < 3; i++) {
      const item = recommendations[(recOffset + i) % recommendations.length];
      const card = document.createElement('div');
      card.className = 'bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-2';
      const cat = document.createElement('span');
      cat.className = 'text-[11px] font-semibold text-teal-400 block';
      cat.textContent = item.cat;
      const name = document.createElement('h3');
      name.className = 'text-base font-bold text-white';
      name.textContent = item.name;
      const loc = document.createElement('p');
      loc.className = 'text-[11px] text-slate-400';
      loc.textContent = item.loc;
      const tip = document.createElement('p');
      tip.className = 'text-xs text-slate-300';
      tip.textContent = item.tip;
      card.append(cat, name, loc, tip);
      track.appendChild(card);
    }
  }

  function renderGallery() {
    const item = galleryItems[galIndex % galleryItems.length];
    document.getElementById('gal-img').src = item.img;
    document.getElementById('gal-loc').textContent = item.loc;
    document.getElementById('gal-item-title').textContent = item.title;
    document.getElementById('gal-caption').textContent = item.cap;

    const thumbs = document.getElementById('gal-thumbs');
    thumbs.replaceChildren();
    galleryItems.forEach((g, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rounded-lg overflow-hidden aspect-video border ${idx === galIndex ? 'border-teal-400 opacity-100' : 'border-slate-800 opacity-60'}`;
      const im = document.createElement('img');
      im.src = g.img;
      im.alt = g.title;
      im.className = 'w-full h-full object-cover';
      btn.appendChild(im);
      btn.addEventListener('click', () => {
        galIndex = idx;
        renderGallery();
      });
      thumbs.appendChild(btn);
    });
  }

  function renderReviews() {
    const grid = document.getElementById('rev-grid');
    if (!grid) return;
    grid.replaceChildren();
    const count = Math.min(3, reviews.length);
    for (let i = 0; i < count; i++) {
      const r = reviews[(revOffset + i) % reviews.length];
      const card = document.createElement('div');
      card.className = 'bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2';
      const head = document.createElement('div');
      head.className = 'flex items-center justify-between text-xs';
      const who = document.createElement('strong');
      who.className = 'text-white';
      who.textContent = `${r.name} (${r.origin})`;
      const stars = document.createElement('span');
      stars.className = 'text-amber-400';
      stars.textContent = '★'.repeat(r.rating);
      head.append(who, stars);

      const pkg = document.createElement('div');
      pkg.className = 'text-[11px] text-teal-400';
      pkg.textContent = r.pkg;

      const comment = document.createElement('p');
      comment.className = 'text-xs text-slate-300 italic';
      comment.textContent = `“${r.comment}”`;

      card.append(head, pkg, comment);
      grid.appendChild(card);
    }
  }

  function renderGuides() {
    const grid = document.getElementById('guides-grid');
    if (!grid) return;
    grid.replaceChildren();
    guides.forEach((g) => {
      const card = document.createElement('div');
      card.className = 'bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-2';
      const h = document.createElement('h4');
      h.className = 'text-sm font-bold text-white';
      h.textContent = g.name;
      const role = document.createElement('p');
      role.className = 'text-[11px] text-teal-400 font-medium';
      role.textContent = g.role;
      const bio = document.createElement('p');
      bio.className = 'text-xs text-slate-300';
      bio.textContent = g.bio;
      const exp = document.createElement('div');
      exp.className = 'text-[11px] text-amber-400 pt-2';
      exp.textContent = g.exp;
      card.append(h, role, bio, exp);
      grid.appendChild(card);
    });
  }

  document.getElementById('btn-toggle-lang')?.addEventListener('click', (e) => {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    e.currentTarget.textContent = currentLang.toUpperCase();
    renderPackages();
  });

  document.querySelectorAll('[data-filter-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      activeCategory = el.getAttribute('data-filter-jump') || 'all';
      renderPackages();
    });
  });

  document.getElementById('modal-pkg-close')?.addEventListener('click', () => {
    const m = document.getElementById('pkg-modal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  });
  document.getElementById('modal-btn-doc')?.addEventListener('click', downloadCityTourDoc);

  document.getElementById('rec-prev')?.addEventListener('click', () => {
    recOffset = (recOffset - 1 + recommendations.length) % recommendations.length;
    renderRecommendations();
  });
  document.getElementById('rec-next')?.addEventListener('click', () => {
    recOffset = (recOffset + 1) % recommendations.length;
    renderRecommendations();
  });

  document.getElementById('gal-prev')?.addEventListener('click', () => {
    galIndex = (galIndex - 1 + galleryItems.length) % galleryItems.length;
    renderGallery();
  });
  document.getElementById('gal-next')?.addEventListener('click', () => {
    galIndex = (galIndex + 1) % galleryItems.length;
    renderGallery();
  });

  document.getElementById('rev-prev')?.addEventListener('click', () => {
    revOffset = (revOffset - 1 + reviews.length) % reviews.length;
    renderReviews();
  });
  document.getElementById('rev-next')?.addEventListener('click', () => {
    revOffset = (revOffset + 1) % reviews.length;
    renderReviews();
  });

  document.getElementById('btn-open-review')?.addEventListener('click', () => {
    const m = document.getElementById('review-modal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  });
  document.getElementById('review-modal-close')?.addEventListener('click', () => {
    const m = document.getElementById('review-modal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  });
  document.getElementById('review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    reviews.unshift({
      name: document.getElementById('rev-name').value.trim(),
      origin: document.getElementById('rev-origin').value.trim() || 'Wisatawan',
      pkg: document.getElementById('rev-package').value,
      rating: Number(document.getElementById('rev-rating').value || 5),
      comment: document.getElementById('rev-comment').value.trim(),
    });
    try {
      localStorage.setItem('travelerspapua_html_reviews', JSON.stringify(reviews));
    } catch {}
    renderReviews();
    const m = document.getElementById('review-modal');
    m.classList.add('hidden');
    m.classList.remove('flex');
    e.target.reset();
  });

  renderPackages();
  renderRecommendations();
  renderGallery();
  renderReviews();
  renderGuides();
})();
