<?php
declare(strict_types=1);

require_once __DIR__ . '/data.php';

header('Content-Type: application/json; charset=utf-8');

$storageDir = __DIR__ . '/storage';
$reviewsFile = $storageDir . '/reviews.json';

if (!is_dir($storageDir)) {
    mkdir($storageDir, 0755, true);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode(['reviews' => loadPhpReviews($defaultReviews)], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawInput = file_get_contents('php://input');
    $body = json_decode($rawInput ?: '', true);
    if (!is_array($body)) {
        $body = $_POST;
    }

    $name = trim(mb_substr((string) ($body['name'] ?? ''), 0, 80));
    $origin = trim(mb_substr((string) ($body['origin'] ?? ''), 0, 80)) ?: 'Wisatawan';
    $packageTaken = trim(mb_substr((string) ($body['packageTaken'] ?? ''), 0, 100)) ?: 'City Tour Sorong + Dokumentasi';
    $comment = trim(mb_substr((string) ($body['comment'] ?? ''), 0, 1000));
    $rating = (int) ($body['rating'] ?? 5);
    $rating = max(1, min(5, $rating));

    if ($name === '' || $comment === '') {
        http_response_code(400);
        echo json_encode(['error' => 'Nama dan ulasan wajib diisi.']);
        exit;
    }

    $reviews = loadPhpReviews($defaultReviews);
    $newReview = [
        'id' => 'rev-' . time(),
        'name' => $name,
        'origin' => $origin,
        'packageTaken' => $packageTaken,
        'rating' => $rating,
        'date' => date('d F Y'),
        'comment' => $comment,
    ];

    array_unshift($reviews, $newReview);
    $reviews = array_slice($reviews, 0, 100);

    file_put_contents(
        $reviewsFile,
        json_encode($reviews, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE),
        LOCK_EX
    );

    http_response_code(201);
    echo json_encode(['review' => $newReview, 'reviews' => $reviews], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
