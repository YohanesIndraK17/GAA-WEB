<?php
// Published admin content (hasil Export dari dashboard admin).
// Simpan file export sebagai published.json di root project, lalu regenerate index.html.
$published_data = null;
$published_file = __DIR__ . '/published.json';
if (is_file($published_file)) {
    $published_raw = file_get_contents($published_file);
    if ($published_raw !== false && trim($published_raw) !== '') {
        $published_decoded = json_decode($published_raw, true);
        if (is_array($published_decoded)) {
            $published_data = base64_encode($published_raw);
        }
    }
}

$page_title = 'PT. Gilang Arthajaya Abadi | Innovative Sheet Metal Solution';
$page_description = 'PT. Gilang Arthajaya Abadi - Innovative sheet metal solution provider in Indonesia. Precision manufacturing, engineering solutions, and high-quality fabrication since 2017.';
$active = 'home';
$main_class = 'home-main';
include __DIR__ . '/partials/header.php';

include __DIR__ . '/sections/hero.php';
include __DIR__ . '/sections/about.php';
include __DIR__ . '/sections/facilities.php';
include __DIR__ . '/sections/products.php';
include __DIR__ . '/sections/sustainability.php';
include __DIR__ . '/sections/clients.php';
include __DIR__ . '/sections/contact.php';

include __DIR__ . '/partials/footer.php';
