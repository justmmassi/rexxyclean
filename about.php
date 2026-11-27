<?php
declare(strict_types=1);

require_once __DIR__ . '/config/security.php';
start_secure_session();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#e7ebef">
    <meta name="description" content="Meet Bexxy Care and Clean, explore our approach to cleaning, and learn how to plan a service in Ottawa and Gatineau.">
    <title>About Bexxy — Bexxy Care and Clean</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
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
            <a href="about.php" aria-current="page">About</a>
            <a href="services.php">Services</a>
            <a href="pricing.php">Pricing</a>
            <a href="contact.php">Contact</a>
            <a class="nav-cta" href="booking.php">Book now <span aria-hidden="true">↗</span></a>
        </nav>
    </header>

    <main class="content-page page-shell about-page">
        <section class="about-hero about-showcase">
            <div class="about-hero-copy">
                <div class="eyebrow"><span class="eyebrow-star" aria-hidden="true">✳</span> Cleaning for Ottawa &amp; Gatineau</div>
                <h1>A little care<br>goes <span class="headline-accent">a long way.</span></h1>
                <p>Bexxy Care and Clean helps keep homes, workplaces, and short-term rentals fresh. From everyday upkeep to move-related cleaning, we’ll talk through your space and what matters most to you.</p>
                <div class="hero-actions">
                    <a class="button button-primary" href="services.php">Explore our services <span aria-hidden="true">↗</span></a>
                    <a class="text-link" href="contact.php">Talk to our team <span aria-hidden="true">↗</span></a>
                </div>
                <div class="about-hero-stats" aria-label="Bexxy service information">
                    <div><strong>6</strong><span>Cleaning services</span></div>
                    <div><strong>24/7</strong><span>Service availability</span></div>
                    <div><strong>2</strong><span>Cities served</span></div>
                </div>
            </div>
            <figure class="about-hero-image">
                <img src="image/bexxy-room.png" alt="A Bexxy team member cleaning a bright window" width="768" height="1160">
                <figcaption>A fresh feeling, room to room.</figcaption>
            </figure>
        </section>

        <section class="about-why content-section" aria-labelledby="about-why-heading">
            <div class="eyebrow">A thoughtful approach</div>
            <h2 id="about-why-heading">Cleaning that starts<br><span class="headline-accent">with what matters.</span></h2>
            <p class="home-section-intro">Every space is different. We keep the process clear, so you can choose a service that fits your home, workplace, or rental.</p>
            <div class="about-reason-grid">
                <article class="content-card">
                    <span class="about-reason-icon" aria-hidden="true">✳</span>
                    <span class="about-card-label">Made for your space</span>
                    <h3>Your priorities come first</h3>
                    <p>Tell us which rooms, areas, and tasks need attention so we can talk through the right scope.</p>
                </article>
                <article class="content-card">
                    <span class="about-reason-icon" aria-hidden="true">✓</span>
                    <span class="about-card-label">Clear from the start</span>
                    <h3>Understand the estimate</h3>
                    <p>Review hourly estimates and discuss optional extras before the final price is confirmed.</p>
                </article>
                <article class="content-card">
                    <span class="about-reason-icon" aria-hidden="true">⌂</span>
                    <span class="about-card-label">Local service</span>
                    <h3>For home, work, and stays</h3>
                    <p>Choose from residential, commercial, rental, move-related, deep, and regular cleaning.</p>
                </article>
            </div>
        </section>

        <section class="about-journey content-section" aria-labelledby="about-journey-heading">
            <div class="about-journey-intro">
                <div class="eyebrow">A simple way to get started</div>
                <h2 id="about-journey-heading">Three steps to<br><span class="headline-accent">a clearer plan.</span></h2>
                <p class="home-section-intro">No need to have every detail figured out. Start with the space and we’ll go from there.</p>
            </div>
            <div class="about-journey-layout">
                <div class="about-step-list">
                    <article class="about-step">
                        <span class="about-step-number">01</span>
                        <div>
                            <h3>Tell us about your space</h3>
                            <p>Share the type of space, what needs attention, and your preferred date.</p>
                        </div>
                    </article>
                    <article class="about-step">
                        <span class="about-step-number">02</span>
                        <div>
                            <h3>Choose a service</h3>
                            <p>Find the right fit for home, work, rental turnovers, or moving day.</p>
                        </div>
                    </article>
                    <article class="about-step">
                        <span class="about-step-number">03</span>
                        <div>
                            <h3>Review the estimate</h3>
                            <p>We’ll discuss availability, the scope, and final pricing before confirming.</p>
                        </div>
                    </article>
                </div>
                <figure class="about-journey-image">
                    <img src="image/services/commercial-cleaning.jpg" alt="A cleaning team caring for a commercial space" width="700" height="467" loading="lazy">
                    <figcaption><strong>Good to know</strong><span>A booking request isn’t a confirmed appointment.</span></figcaption>
                </figure>
            </div>
        </section>

        <section class="about-bottom-cta" aria-labelledby="about-cta-heading">
            <div>
                <div class="eyebrow">Ready when you are</div>
                <h2 id="about-cta-heading">Let’s make room<br>for <span class="headline-accent">a little more ease.</span></h2>
                <p>Explore the cleaning services available in Ottawa and Gatineau, or reach out with a question.</p>
            </div>
            <div class="hero-actions">
                <a class="button button-primary" href="services.php">View services <span aria-hidden="true">↗</span></a>
                <a class="text-link" href="contact.php">Contact Bexxy <span aria-hidden="true">↗</span></a>
            </div>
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
</body>
</html>
