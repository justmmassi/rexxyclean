<?php
declare(strict_types=1);

require_once __DIR__ . '/config/security.php';
start_secure_session();
$pricing = require __DIR__ . '/config/pricing.php';

$service_details = [
    'residential' => [
        'image' => 'residential-cleaning.jpg',
        'image_position' => 'center 30%',
        'alt' => 'A cleaner caring for a bright living room',
        'description' => 'Cleaning for houses and apartments, shaped around the rooms and priorities you share.',
    ],
    'deep' => [
        'image' => 'deep-cleaning.jpg',
        'image_position' => 'center',
        'alt' => 'A gloved hand carefully scrubbing a bathroom fixture',
        'description' => 'A detailed clean for the areas that need extra care and attention.',
    ],
    'commercial' => [
        'image' => 'commercial-cleaning.jpg',
        'image_position' => 'center',
        'alt' => 'A team cleaning a commercial dining space',
        'description' => 'Cleaning for offices and commercial spaces. Tell us which areas and schedule suit your business.',
    ],
    'move' => [
        'image' => 'move-cleaning.jpg',
        'image_position' => '30% 85%',
        'alt' => 'A cleaner vacuuming a bright interior',
        'description' => 'Get a home ready for a new arrival or leave it fresh when you move out.',
    ],
    'rental' => [
        'image' => 'rental-cleaning.jpg',
        'image_position' => 'center',
        'alt' => 'Fresh bedding being prepared for a guest',
        'description' => 'Cleaning for short-term rental properties between guest stays.',
    ],
    'maintenance' => [
        'image' => 'regular-maintenance.jpg',
        'image_position' => 'center 90%',
        'alt' => 'A cleaner wiping down a kitchen surface',
        'description' => 'Choose recurring visits to help keep your space in good shape.',
    ],
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#e7ebef">
    <meta name="description" content="Explore Bexxy's residential, deep, commercial, move, rental, and regular cleaning services in Ottawa and Gatineau.">
    <title>Cleaning services — Bexxy Care and Clean</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css">
    <link rel="stylesheet" href="index.css">
    <link rel="stylesheet" href="mobile.css?v=1">
</head>
<body>
    <header class="site-header">
        <a class="brand" href="index.php" aria-label="Bexxy Care and Clean home">
            <img src="image/download.png" alt="Bexxy Care and Clean" width="480" height="140">
        </a>
        <nav class="primary-nav" aria-label="Main navigation">
            <a href="index.php">Home</a>
            <a href="about.php">About</a>
            <a href="services.php" aria-current="page">Services</a>
            <a href="pricing.php">Pricing</a>
            <a href="contact.php">Contact</a>
            <a class="nav-cta" href="booking.php">Book now <span aria-hidden="true">↗</span></a>
        </nav>
    </header>

    <main class="content-page page-shell">
        <section class="service-page-hero" aria-labelledby="services-heading">
            <div class="service-page-hero-copy">
                <div class="eyebrow"><span class="eyebrow-star" aria-hidden="true">✳</span> Ottawa &amp; Gatineau · available 24/7</div>
                <h1 id="services-heading">A clean that fits<br><span class="headline-accent">your kind of space.</span></h1>
                <p>From regular home upkeep to a fresh start on moving day, explore the services Bexxy offers. Choose what sounds right, then tell us a little about your space.</p>
                <div class="hero-actions">
                    <a class="button button-primary" href="booking.php">Request a cleaning <span aria-hidden="true">↗</span></a>
                    <a class="text-link" href="pricing.php">See estimated rates <span aria-hidden="true">↗</span></a>
                </div>
            </div>
            <figure class="service-page-hero-image">
                <img src="image/services/residential-cleaning.jpg" alt="A cleaner caring for a bright living room" width="700" height="467">
                <figcaption>Care for the spaces you live in.</figcaption>
            </figure>
        </section>

        <section class="content-section service-listing" aria-labelledby="service-listing-heading">
            <div class="eyebrow">Find your service</div>
            <h2 id="service-listing-heading">Good work for<br><span class="headline-accent">everyday spaces.</span></h2>
            <div class="service-carousel" role="region" aria-roledescription="carousel" aria-label="Cleaning services">
                <button class="service-carousel-arrow service-carousel-prev" type="button" aria-label="Previous service">
                    <span aria-hidden="true">&larr;</span>
                </button>
                <div class="service-detail-grid swiper" tabindex="0">
                    <div class="swiper-wrapper">
                <?php foreach ($pricing['services'] as $slug => $service): ?>
                    <?php $detail = $service_details[$slug]; ?>
                    <article class="service-detail-card swiper-slide" role="group" aria-roledescription="slide" aria-label="<?= escape_html($service['label']) ?>">
                        <div class="service-detail-image">
                            <img
                                src="image/services/<?= escape_html($detail['image']) ?>"
                                alt="<?= escape_html($detail['alt']) ?>"
                                width="700"
                                height="467"
                                loading="lazy"
                                style="object-position: <?= escape_html($detail['image_position']) ?>"
                            >
                        </div>
                        <div class="service-detail-copy">
                            <span class="about-card-label"><?= escape_html($pricing['currency_label'] . ' ' . number_format($service['per_hour'], 2)) ?> per cleaner-hour</span>
                            <h3><?= escape_html($service['label']) ?></h3>
                            <p><?= escape_html($detail['description']) ?></p>
                            <a class="text-link" href="booking.php?service=<?= rawurlencode((string) $slug) ?>">
                                Request this service <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
                    </div>
                </div>
                <button class="service-carousel-arrow service-carousel-next" type="button" aria-label="Next service">
                    <span aria-hidden="true">&rarr;</span>
                </button>
                <div class="service-carousel-pagination" aria-label="Choose a service"></div>
            </div>
            <p class="service-rate-note">Rates are preliminary estimates per cleaner-hour. The final price depends on the scope and is confirmed with you before booking.</p>
        </section>

        <section class="content-contact service-page-contact" aria-labelledby="service-contact-heading">
            <div>
                <div class="eyebrow">Not sure which one to choose?</div>
                <h2 id="service-contact-heading">Let’s figure it out together.</h2>
                <p>Share what kind of space you have and what you’d like done. We’ll talk through the right service, timing, and estimate.</p>
            </div>
            <a class="button button-dark" href="contact.php">Contact Bexxy <span aria-hidden="true">↗</span></a>
        </section>
    </main>

    <footer class="site-footer">
        <div class="footer-bottom page-shell">
            <p>© 2026 Bexxy Care and Clean</p>
            <a href="privacy.php">Privacy notice</a>
        </div>
    </footer>
    <script src="navigation.js?v=5" defer></script>
    <script src="language.js?v=7" defer></script>
    <script src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js" defer></script>
    <script src="assets/js/services-carousel.js?v=1" defer></script>
</body>
</html>
