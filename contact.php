<?php
declare(strict_types=1);

require_once __DIR__ . '/config/security.php';
require_once __DIR__ . '/config/notifications.php';
start_secure_session();

function contact_posted_string(string $key): string
{
    return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
}

function contact_text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

$contact_form = [
    'name' => '',
    'email' => '',
    'phone' => '',
    'subject' => '',
    'message' => '',
];
$contact_errors = [];
$contact_message_sent = !empty($_SESSION['contact_message_sent']);
unset($_SESSION['contact_message_sent']);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($contact_form as $key => $value) {
        $contact_form[$key] = contact_posted_string($key);
    }

    $submitted_token = contact_posted_string('csrf_token');
    if (!valid_csrf_token($submitted_token)) {
        $contact_errors[] = 'Your form session expired. Refresh the page and submit your message again.';
    }
    if (contact_posted_string('website') !== '') {
        http_response_code(400);
        exit('Invalid contact request.');
    }

    $submitted_at = filter_var(contact_posted_string('form_started_at'), FILTER_VALIDATE_INT);
    if ($submitted_at === false || $submitted_at > time() || time() - $submitted_at < 3) {
        $contact_errors[] = 'Please wait a moment and submit your message again.';
    }

    if ($contact_form['name'] === '' || contact_text_length($contact_form['name']) > 150) {
        $contact_errors[] = 'Enter your name (up to 150 characters).';
    }
    if (!filter_var($contact_form['email'], FILTER_VALIDATE_EMAIL) || strlen($contact_form['email']) > 254) {
        $contact_errors[] = 'Enter a valid email address.';
    }
    if ($contact_form['phone'] !== '' && !preg_match('/^[0-9+\s().-]{7,30}$/D', $contact_form['phone'])) {
        $contact_errors[] = 'Enter a valid phone number.';
    }
    if (contact_text_length($contact_form['subject']) > 150) {
        $contact_errors[] = 'Keep the subject under 150 characters.';
    }
    if ($contact_form['message'] === '' || contact_text_length($contact_form['message']) > 3000) {
        $contact_errors[] = 'Enter a message of up to 3,000 characters.';
    }

    $contact_submissions = $_SESSION['contact_submissions'] ?? [];
    if (!is_array($contact_submissions)) {
        $contact_submissions = [];
    }
    $contact_submissions = array_values(array_filter(
        $contact_submissions,
        static fn ($timestamp): bool => is_int($timestamp) && $timestamp > time() - 3600
    ));
    if (count($contact_submissions) >= 5) {
        $contact_errors[] = 'Too many contact attempts. Please wait and try again later.';
    }

    if (!$contact_errors) {
        $contact_submissions[] = time();
        $_SESSION['contact_submissions'] = $contact_submissions;
        if (send_contact_notification(
            $contact_form['name'],
            $contact_form['email'],
            $contact_form['phone'],
            $contact_form['subject'],
            $contact_form['message']
        )) {
            $_SESSION['contact_message_sent'] = true;
            header('Location: contact.php#contact-message-form', true, 303);
            exit;
        }

        $contact_errors[] = 'We could not send your message right now. Please try again or email Bexxy directly.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#e7ebef">
    <meta name="description" content="Send Bexxy Care and Clean a message directly or contact the team about cleaning services in Ottawa and Gatineau.">
    <title>Contact Bexxy — Bexxy Care and Clean</title>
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
            <a href="about.php">About</a>
            <a href="services.php">Services</a>
            <a href="pricing.php">Pricing</a>
            <a href="contact.php" aria-current="page">Contact</a>
            <a class="nav-cta" href="booking.php">Book now <span aria-hidden="true">↗</span></a>
        </nav>
    </header>

    <main class="content-page page-shell">
        <section class="contact-page-hero">
            <div class="eyebrow"><span class="eyebrow-star" aria-hidden="true">✳</span> Here to help · Ottawa &amp; Gatineau</div>
            <h1>Let’s talk about<br><span class="headline-accent">your space.</span></h1>
            <p>Have a question or want to plan a cleaning? Call or email Bexxy Care and Clean. If you’re ready to request an appointment, the booking form is the best place to share the details.</p>
        </section>

        <section class="contact-method-grid" aria-label="Ways to contact Bexxy">
            <article class="contact-method-card">
                <span class="contact-method-icon" aria-hidden="true">↗</span>
                <div class="eyebrow">Give us a call</div>
                <h2>Prefer to talk?</h2>
                <p>Call about a service, your space, or a request you’ve already sent.</p>
                <a class="contact-method-link" href="tel:+16137102787">613-710-2787 <span aria-hidden="true">↗</span></a>
            </article>
            <article class="contact-method-card">
                <span class="contact-method-icon" aria-hidden="true">@</span>
                <div class="eyebrow">Send an email</div>
                <h2>Write us a note.</h2>
                <p>Tell us what you’d like to know and we’ll get back to you.</p>
                <a class="contact-method-link contact-email-link" href="mailto:bexxycare.and.clean26@gmail.com">bexxycare.and.clean26@gmail.com <span aria-hidden="true">↗</span></a>
            </article>
        </section>

        <section class="content-section contact-message-section" aria-labelledby="contact-message-heading">
            <div class="contact-message-intro">
                <div class="eyebrow">A direct line to our team</div>
                <h2 id="contact-message-heading">Leave a message.</h2>
                <p>Have a question? Leave us a message and we’ll reply to the email address you provide.</p>
            </div>
            <form class="contact-message-form" id="contact-message-form" method="post" action="contact.php#contact-message-form">
                <input type="hidden" name="csrf_token" value="<?= escape_html(new_csrf_token()) ?>">
                <input type="hidden" name="form_started_at" value="<?= time() ?>">
                <div class="booking-honeypot" aria-hidden="true">
                    <label for="contact-website">Leave this field empty</label>
                    <input type="text" id="contact-website" name="website" tabindex="-1" autocomplete="off">
                </div>

                <?php if ($contact_message_sent): ?>
                    <p class="contact-message-alert contact-message-success" role="status">Thanks — your message was sent. We’ll get back to you soon.</p>
                <?php endif; ?>
                <?php if ($contact_errors): ?>
                    <div class="contact-message-alert contact-message-error" role="alert">
                        <strong>Please review your message:</strong>
                        <ul>
                            <?php foreach ($contact_errors as $error): ?>
                                <li><?= escape_html($error) ?></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                <?php endif; ?>

                <div class="form-grid">
                    <label class="form-field" for="contact-name">
                        <span>Your name <span aria-hidden="true">*</span></span>
                        <input type="text" id="contact-name" name="name" value="<?= escape_html($contact_form['name']) ?>" maxlength="150" autocomplete="name" required>
                    </label>
                    <label class="form-field" for="contact-email">
                        <span>Email address <span aria-hidden="true">*</span></span>
                        <input type="email" id="contact-email" name="email" value="<?= escape_html($contact_form['email']) ?>" maxlength="254" autocomplete="email" required>
                    </label>
                    <label class="form-field" for="contact-phone">
                        <span>Phone number (optional)</span>
                        <input type="tel" id="contact-phone" name="phone" value="<?= escape_html($contact_form['phone']) ?>" maxlength="30" autocomplete="tel">
                    </label>
                    <label class="form-field" for="contact-subject">
                        <span>Subject (optional)</span>
                        <input type="text" id="contact-subject" name="subject" value="<?= escape_html($contact_form['subject']) ?>" maxlength="150">
                    </label>
                    <label class="form-field form-field-wide" for="contact-message">
                        <span>Your message <span aria-hidden="true">*</span></span>
                        <textarea id="contact-message" name="message" rows="6" maxlength="3000" required><?= escape_html($contact_form['message']) ?></textarea>
                    </label>
                </div>

                <div class="contact-message-submit">
                    <p>Fields marked with * are required. Your message will be sent directly to the Bexxy team. Please don’t include payment or sensitive information.</p>
                    <button class="button button-primary" type="submit">Send message <span aria-hidden="true">↗</span></button>
                </div>
            </form>
        </section>

        <section class="content-section contact-details" aria-labelledby="contact-details-heading">
            <div>
                <div class="eyebrow">A few helpful details</div>
                <h2 id="contact-details-heading">The details,<br><span class="headline-accent">at a glance.</span></h2>
            </div>
            <div class="contact-detail-list">
                <article>
                    <span class="contact-detail-number">01</span>
                    <div><h3>Where we serve</h3><p>Ottawa and Gatineau.</p></div>
                </article>
                <article>
                    <span class="contact-detail-number">02</span>
                    <div><h3>When cleaning is available</h3><p>Service is available 24 hours a day, seven days a week. Requested times are confirmed with you.</p></div>
                </article>
                <article>
                    <span class="contact-detail-number">03</span>
                    <div><h3>Ready to request a clean?</h3><p>Use the booking form to share your service, preferred date, and details about your space. Sending a request doesn’t confirm an appointment or charge you.</p></div>
                </article>
            </div>
        </section>

        <section class="content-contact contact-booking-cta" aria-labelledby="contact-booking-heading">
            <div>
                <div class="eyebrow">Ready when you are</div>
                <h2 id="contact-booking-heading">Tell us what you need cleaned.</h2>
                <p>We’ll follow up to discuss availability and confirm the final price before an appointment is booked.</p>
            </div>
            <a class="button button-dark" href="booking.php">Request a cleaning <span aria-hidden="true">↗</span></a>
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
