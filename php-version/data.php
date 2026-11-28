<?php
declare(strict_types=1);

const WHATSAPP_PHONE = '082398581997';
const WHATSAPP_INTL = '6282398581997';
const BRAND_NAME = 'travelerspapua.com';

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function getCurrentLang(): string
{
    return (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'id';
}

$translations = [
    'id' => [
        'title' => 'travelerspapua.com - Jelajah & Tour Kota Sorong',
        'navPackages' => 'Paket Wisata',
        'navRecommendations' => 'Rekomendasi',
        'navGallery' => 'Galeri',
        'navReviews' => 'Ulasan',
        'navAbout' => 'Tentang Kami',
        'navBookWA' => 'Reservasi WhatsApp',
        'heroSub' => 'Mau ke Sorong tapi bingung',
        'heroMain' => 'Mau ke mana dan sama siapa?',
        'heroDesc' => 'travelerspapua.com siap menjadi sahabat perjalanan terpercaya mulai dari temani liburan, nongkrong, dan temani kalian makan malam guys, karena kami juga siap memberikan kalian experience baru di Kota Sorong.',
        'ctaExplore' => 'Lihat Paket & Solusi',
        'ctaWA' => 'Tanya Langsung via WA',
        'qpTitle' => 'Pencarian Cepat Kebutuhan Wisata Anda',
        'qpSubtitle' => 'Pilih tipe perjalanan yang Anda cari hari ini:',
        'pkgTitle' => 'Spot & Paket Wisata Unggulan',
        'pkgSubtitle' => 'Pilihan paket terbaik dengan pemandu lokal terverifikasi, harga transparan, dan pengalaman otentik di Kota Sorong dan sekitarnya.',
        'recTitle' => 'Rekomendasi Tempat & Panduan Kota Sorong',
        'galTitle' => 'Galeri Dokumentasi Wisata & Aktivitas',
        'revTitle' => 'Ulasan & Masukan Pelanggan',
        'aboutQuote' => '“Kami siap layani Anda kapan pun dan di mana pun tanpa rasa khawatir dan takut sendiri di Kota Sorong.”',
        'aboutDesc' => 'travelerspapua.com didirikan oleh perkumpulan pemuda dan pemandu wisata lokal asli Papua Barat Daya untuk memastikan Anda menikmati keindahan alam eksotis, kuliner lezat, dan keramahtamahan sejati masyarakat Sorong secara aman dan transparan.',
    ],
    'en' => [
        'title' => 'travelerspapua.com - Sorong City Tour & Local Guide',
        'navPackages' => 'Tour Packages',
        'navRecommendations' => 'Recommendations',
        'navGallery' => 'Gallery',
        'navReviews' => 'Reviews',
        'navAbout' => 'About Us',
        'navBookWA' => 'WhatsApp Booking',
        'heroSub' => 'Visiting Sorong but wondering',
        'heroMain' => 'Where to go and who to explore with?',
        'heroDesc' => 'travelerspapua.com is ready to be your trusted travel partner—from accompanying your vacation, hanging out, to joining you for dinner, guys! We are ready to bring you fresh, exciting experiences in Sorong City.',
        'ctaExplore' => 'Explore Packages & Solutions',
        'ctaWA' => 'Chat on WhatsApp',
        'qpTitle' => 'Quick Trip Finder',
        'qpSubtitle' => 'Select what fits your travel plans today:',
        'pkgTitle' => 'Featured Spots & Tour Packages',
        'pkgSubtitle' => 'Curated travel packages with verified local guides, upfront pricing, and authentic experiences across Sorong City and Southwest Papua.',
        'recTitle' => 'Curated Sorong Recommendations & Travel Guide',
        'galTitle' => 'Documentation Gallery & Tour Activities',
        'revTitle' => 'Customer Reviews & Feedback',
        'aboutQuote' => '“We are ready to serve and guide you anytime and anywhere without worry and without feeling alone in Sorong City.”',
        'aboutDesc' => 'travelerspapua.com was formed by indigenous Southwest Papuan tour guides and youth so you can enjoy rainforests, turquoise waters, and local warmth comfortably and transparently.',
    ],
];

$packages = [
    [
        'id' => 'open-trip-raja-ampat',
        'category' => 'rajaampat',
        'title' => ['id' => '1. Open Trip Raja Ampat', 'en' => '1. Raja Ampat Open Trip'],
        'tagline' => ['id' => 'Piaynemo, Telaga Bintang, Pasir Timbul & Arborek', 'en' => 'Piaynemo, Star Lagoon, Pasir Timbul & Arborek'],
        'price' => 1750000,
        'unit' => ['id' => 'per orang (Speedboat PP)', 'en' => 'per person (Speedboat Round-Trip)'],
        'image' => '../src/assets/images/raja_ampat_piaynemo_1795791484928.jpg',
        'desc' => [
            'id' => 'Jelajahi gugusan karst Piaynemo, Telaga Bintang, Pasir Timbul, dan spot snorkeling Arborek berangkat langsung dari Pelabuhan Sorong. Tersedia juga paket 3H2M via WhatsApp 082398581997.',
            'en' => 'Explore Piaynemo karst islands, Star Lagoon, Pasir Timbul sandbar, and Arborek snorkeling departing straight from Sorong Harbor. Overnight 3D2N options available via WA 082398581997.',
        ],
        'highlights' => [
            'id' => ['Puncak Karst Piaynemo & Telaga Bintang', 'Pasir Timbul & Snorkeling Arborek/Yenbuba', 'Speedboat PP Sorong + makan siang & dokumentasi'],
            'en' => ['Piaynemo Viewpoint & Star Lagoon', 'Pasir Timbul & Arborek/Yenbuba Snorkeling', 'Round-trip speedboat + lunch & documentation'],
        ],
        'hasDoc' => false,
    ],
    [
        'id' => 'sorong-kepulauan',
        'category' => 'island',
        'title' => ['id' => '2. Sorong Kepulauan / Hopping Island', 'en' => '2. Sorong Islands / Island Hopping'],
        'tagline' => ['id' => 'Pulau Doom, Pulau Soop, Pulau Jefman & Pulau Um', 'en' => 'Doom, Soop, Jefman & Um Islands'],
        'price' => 200000,
        'unit' => ['id' => 'per pax (min 10pax)', 'en' => 'per pax (min 10pax)'],
        'image' => '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg',
        'desc' => [
            'id' => 'Paket snorkeling dan foto-foto jelajah 4 pulau eksotis di depan Kota Sorong termasuk Pulau Doom kolonial dan Pulau Um.',
            'en' => 'Snorkeling and photo hopping trip across 4 exotic islands facing Sorong including colonial Doom Island and Um Island.',
        ],
        'highlights' => [
            'id' => ['Snorkeling terumbu karang alami', 'Kota tua Pulau Doom & ribuan kelelawar Pulau Um', 'Alat snorkeling & dokumentasi foto'],
            'en' => ['Coral reef snorkeling', 'Doom Island colonial history & Um Island bats', 'Snorkel gear & photo documentation'],
        ],
        'hasDoc' => false,
    ],
    [
        'id' => 'city-tour-sorong',
        'category' => 'city',
        'title' => ['id' => '3. City Tour Sorong + Dokumentasi', 'en' => '3. Sorong City Tour + Documentation'],
        'tagline' => ['id' => 'Pagoda Sapta Ratna, Tembok Berlin, Pasar Rufei & Abon Hawaii', 'en' => 'Sapta Ratna, Berlin Wall, Rufei Market & Hawaii Rolls'],
        'price' => 250000,
        'unit' => ['id' => 'per orang (Itinerary .DOC)', 'en' => 'per person (.DOC Itinerary)'],
        'image' => '../src/assets/images/teman_jalan_sorong_1794470899954.jpg',
        'desc' => [
            'id' => 'Keliling ikon Kota Sorong lengkap dengan dokumentasi perjalanan dan file itinerary resmi yang dapat didownload (.doc).',
            'en' => 'Explore Sorong City icons with travel documentation and a downloadable .doc itinerary.',
        ],
        'highlights' => [
            'id' => ['Pagoda Sapta Ratna & Monumen Sorong', 'Belanja Abon Gulung Hawaii & Pasar Rufei', 'File Itinerary format .doc siap download'],
            'en' => ['Sapta Ratna Pagoda & Sorong Monument', 'Hawaii Beef Rolls & Rufei Market', 'Downloadable .doc itinerary'],
        ],
        'hasDoc' => true,
    ],
    [
        'id' => 'fun-fishing-mancing',
        'category' => 'fishing',
        'title' => ['id' => '4. Fun Fishing / Mancing', 'en' => '4. Fun Fishing / Sea Angling'],
        'tagline' => ['id' => 'Spot Karang Pulau Soop, Jefman & Selat Dampier', 'en' => 'Coral Reefs of Soop, Jefman & Dampier Strait'],
        'price' => 450000,
        'unit' => ['id' => 'per orang (Half / Full Day)', 'en' => 'per person (Half / Full Day)'],
        'image' => '../src/assets/images/sorong_fun_fishing_1795791486142.jpg',
        'desc' => [
            'id' => 'Seru-seruan mancing ikan karang segar di perairan Sorong bersama kapten lokal, lengkap dengan perahu, umpan segar, dan opsi bakar ikan di tepi pantai.',
            'en' => 'Enjoy reef fishing in clear Sorong waters with a local captain, including boat, fresh bait, and optional beachfront fish BBQ.',
        ],
        'highlights' => [
            'id' => ['Spot kakap merah, kerapu, kuwe & barakuda', 'Perahu, kapten lokal, umpan & coolbox es', 'Opsi bakar ikan hasil tangkapan di pulau'],
            'en' => ['Red snapper, grouper, trevally & barracuda', 'Boat, local captain, bait & ice cooler', 'Optional island beachfront catch BBQ'],
        ],
        'hasDoc' => false,
    ],
];

$recommendations = [
    ['name' => 'Roti Abon Gulung Hawaii Sorong', 'cat' => 'Kuliner Khas', 'loc' => 'Jl. Bubara No. 1, Sorong', 'tip' => 'Beli sebelum sore agar pilihan rasa original, keju, dan tuna masih lengkap.'],
    ['name' => 'Papeda & Ikan Kuah Kuning', 'cat' => 'Kuliner Khas', 'loc' => 'Jl. Sam Ratulangi / Kampung Baru', 'tip' => 'Sajikan hangat dengan sambal colo-colo dan sayur bunga pepaya.'],
    ['name' => 'Kelapa Bakar Rempah Tembok Berlin', 'cat' => 'Kuliner & Hangout', 'loc' => 'Tanggul Tembok Berlin', 'tip' => 'Nikmati sore hari sambil menatap siluet Pulau Doom saat sunset.'],
    ['name' => 'Pulau Doom (Kota Tua)', 'cat' => 'Sejarah', 'loc' => '10 menit dari Pelabuhan Rakyat', 'tip' => 'Keliling pulau naik becak unik khas Pulau Doom.'],
    ['name' => 'Pagoda Sapta Ratna', 'cat' => 'Sejarah & Viewpoint', 'loc' => 'Bukit Kampung Baru', 'tip' => 'Spot foto 360 derajat terbaik menghadap Pelabuhan Sorong.'],
    ['name' => 'Pantai Tanjung Kasuari', 'cat' => 'Alam & Pantai', 'loc' => 'Distrik Sorong Barat', 'tip' => 'Pasir putih bersih dengan ombak tenang, cocok untuk piknik sore.'],
];

$galleryItems = [
    ['title' => 'Puncak Karst Piaynemo Raja Ampat', 'loc' => 'Piaynemo & Telaga Bintang', 'img' => '../src/assets/images/raja_ampat_piaynemo_1795791484928.jpg', 'cap' => 'Gugusan pulau batu kapur dan laguna toska Raja Ampat.'],
    ['title' => 'Kepulauan Sorong dari Udara', 'loc' => 'Pulau Doom & Soop', 'img' => '../src/assets/images/hero_sorong_islands_1794470898445.jpg', 'cap' => 'Gugusan pulau eksotis di depan Kota Sorong.'],
    ['title' => 'Snorkeling Pulau Um', 'loc' => 'Pulau Um & Jefman', 'img' => '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg', 'cap' => 'Terumbu karang alami di perairan Sorong.'],
    ['title' => 'City Tour & Dokumentasi Sorong', 'loc' => 'Tanjung Kasuari & Kota Sorong', 'img' => '../src/assets/images/teman_jalan_sorong_1794470899954.jpg', 'cap' => 'Jelajah sudut ikonik bersama pemandu travelerspapua.com.'],
    ['title' => 'Fun Fishing / Mancing Sorong', 'loc' => 'Selat Dampier & Pulau Soop', 'img' => '../src/assets/images/sorong_fun_fishing_1795791486142.jpg', 'cap' => 'Serunya mancing ikan karang segar bersama kapten lokal.'],
];

$guides = [
    ['name' => 'Octovianus Kambu', 'role' => 'Koordinator Open Trip Raja Ampat & Navigator Laut', 'exp' => '9 Tahun Pengalaman', 'bio' => 'Memandu rute Piaynemo, Telaga Bintang, Pasir Timbul & Arborek dengan aman dan nyaman.'],
    ['name' => 'Yohanis "Anis" Mayor', 'role' => 'Koordinator City Tour & Dokumentasi Lokal', 'exp' => '6 Tahun Pengalaman', 'bio' => 'Pemandu ramah yang siap memandu wisata sejarah, kuliner khas, dan dokumentasi di Sorong.'],
    ['name' => 'Mikael Wanma', 'role' => 'Pemandu Hopping Island & Kapten Fun Fishing', 'exp' => '7 Tahun Pengalaman', 'bio' => 'Ahli navigasi bahari Sorong Kepulauan dan titik spot mancing karang Selat Dampier.'],
];

$defaultReviews = [
    [
        'id' => 'rev-1',
        'name' => 'Dimas Wicaksono',
        'origin' => 'Jakarta Selatan',
        'packageTaken' => 'City Tour Sorong + Dokumentasi',
        'rating' => 5,
        'date' => '3 November 2026',
        'comment' => 'Awalnya ragu mau ke mana pas transit di Sorong. Untung pakai City Tour travelerspapua.com, pemandunya ramah, kulineran papeda dan dokumentasinya mantap!',
    ],
    [
        'id' => 'rev-2',
        'name' => 'Sarah & Liam Miller',
        'origin' => 'Melbourne, Australia',
        'packageTaken' => 'Open Trip Raja Ampat',
        'rating' => 5,
        'date' => '28 Oktober 2026',
        'comment' => 'Seamless Open Trip Raja Ampat from Sorong! Piaynemo and Star Lagoon were breathtaking and snorkeling at Yenbuba was unforgettable.',
    ],
    [
        'id' => 'rev-3',
        'name' => 'Hendra Wijaya',
        'origin' => 'Makassar',
        'packageTaken' => 'Fun Fishing / Mancing',
        'rating' => 5,
        'date' => '2 Oktober 2026',
        'comment' => 'Spot mancing karang di sekitar Pulau Soop dan Jefman gacor banget! Dapat kerapu dan kakap merah segar langsung dibakar di tepi pantai.',
    ],
];

function loadPhpReviews(array $fallback): array
{
    $file = __DIR__ . '/storage/reviews.json';
    if (!is_file($file)) {
        return $fallback;
    }
    $raw = file_get_contents($file);
    if ($raw === false) {
        return $fallback;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) && count($decoded) > 0 ? $decoded : $fallback;
}
