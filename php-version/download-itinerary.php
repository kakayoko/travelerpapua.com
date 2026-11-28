<?php
declare(strict_types=1);

require_once __DIR__ . '/data.php';

$lang = getCurrentLang();
$isId = $lang === 'id';
$filename = 'ITINERARY_CITY_TOUR_SORONG_' . strtoupper($lang) . '.doc';

header('Content-Type: application/msword; charset=utf-8');
header('Content-Disposition: attachment; filename="' . $filename . '"');
?>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset="utf-8">
<title>Itinerary Resmi City Tour Kota Sorong - travelerspapua.com</title>
<style>
  body { font-family: 'Calibri', 'Arial', sans-serif; line-height: 1.6; color: #1e293b; padding: 20px; }
  h1 { color: #0f766e; border-bottom: 2px solid #0f766e; padding-bottom: 8px; }
  .header-box { background: #f1f5f9; padding: 15px; border-left: 4px solid #0f766e; margin-bottom: 20px; }
  .schedule-item { margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid #e2e8f0; }
  .time { font-weight: bold; color: #d97706; }
  .contact-footer { margin-top: 30px; padding-top: 12px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569; }
</style>
</head>
<body>
  <h1><?= $isId ? 'ITINERARY RESMI CITY TOUR KOTA SORONG' : 'OFFICIAL SORONG CITY TOUR ITINERARY' ?></h1>
  <div class="header-box">
    <strong>Operator:</strong> travelerspapua.com<br>
    <strong>WhatsApp:</strong> 082398581997<br>
    <strong><?= $isId ? 'Durasi' : 'Duration' ?>:</strong> 08.30 - 19.00 WIT<br>
    <strong><?= $isId ? 'Lokasi' : 'Location' ?>:</strong> Kota Sorong, Papua Barat Daya
  </div>
  <div class="schedule-item"><div class="time">08.30 - 09.00 WIT</div><strong>Penjemputan Hotel / Bandara DEO Sorong</strong></div>
  <div class="schedule-item"><div class="time">09.15 - 10.30 WIT</div><strong>Pagoda Sapta Ratna (360° Viewpoint Kota &amp; Pelabuhan)</strong></div>
  <div class="schedule-item"><div class="time">10.45 - 11.45 WIT</div><strong>Monumen Tugu Minyak Sorong &amp; Sejarah NNGPM</strong></div>
  <div class="schedule-item"><div class="time">12.00 - 13.30 WIT</div><strong>Makan Siang Khas: Papeda &amp; Ikan Kuah Kuning</strong></div>
  <div class="schedule-item"><div class="time">13.45 - 15.15 WIT</div><strong>Pasar Tradisional Modern Rufei</strong></div>
  <div class="schedule-item"><div class="time">15.30 - 16.45 WIT</div><strong>Pusat Oleh-oleh Abon Gulung Hawaii Sorong</strong></div>
  <div class="schedule-item"><div class="time">17.00 - 18.30 WIT</div><strong>Tembok Berlin &amp; Kelapa Bakar Rempah Sunset</strong></div>
  <div class="schedule-item"><div class="time">18.30 - 19.00 WIT</div><strong>Pengantaran Kembali ke Hotel / Bandara</strong></div>
  <div class="contact-footer">
    <strong>travelerspapua.com</strong> — WhatsApp 082398581997 | Website: travelerspapua.com
  </div>
</body>
</html>
