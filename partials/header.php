<?php
$page_title = $page_title ?? 'PT. Gilang Arthajaya Abadi | Innovative Sheet Metal Solution';
$page_description = $page_description ?? 'PT. Gilang Arthajaya Abadi - Innovative sheet metal solution provider in Indonesia. Precision manufacturing, engineering solutions, and high-quality fabrication since 2017.';
$active = $active ?? '';
$main_class = $main_class ?? 'home-main';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="<?php echo htmlspecialchars($page_description, ENT_QUOTES, 'UTF-8'); ?>" />
  <meta name="theme-color" content="#1a100e" />
  <title><?php echo htmlspecialchars($page_title, ENT_QUOTES, 'UTF-8'); ?></title>
  <link rel="icon" type="image/png" sizes="64x64" href="images/favicon-64.png" />
  <link rel="icon" type="image/png" sizes="256x256" href="images/favicon.png" />
  <link rel="apple-touch-icon" href="images/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css?v=<?php echo is_file(__DIR__ . '/../styles.css') ? filemtime(__DIR__ . '/../styles.css') : '1'; ?>" />
</head>
<body>
  <!-- Ambient liquid background -->
  <div class="ambient" aria-hidden="true">
    <div class="blob blob-a"></div>
    <div class="blob blob-b"></div>
    <div class="blob blob-c"></div>
    <div class="blob blob-d"></div>
    <div class="grain"></div>
  </div>

  <!-- Navigation -->
  <header class="site-header" id="site-header">
    <nav class="nav container">
      <a class="brand" href="#home" aria-label="Gilang Arthajaya Abadi home">
        <img src="images/logo.png" alt="PT. Gilang Arthajaya Abadi logo" class="brand-mark" data-cms-img="img.logo" width="150" height="65" />
      </a>

      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-menu">
        <span></span><span></span>
      </button>

      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">
          <li><a class="nav-link" href="#about">About</a></li>
          <li><a class="nav-link" href="#facilities">Facilities</a></li>
          <li><a class="nav-link" href="#products">Products</a></li>
          <li><a class="nav-link" href="#sustainability">Sustainability</a></li>
          <li><a class="nav-link" href="#clients">Clients</a></li>
        </ul>
        <a class="btn btn-primary btn-small nav-cta" href="#contact">
          <span>Get in Touch</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>
    </nav>
  </header>

  <main id="home" class="<?php echo htmlspecialchars($main_class, ENT_QUOTES, 'UTF-8'); ?>">
