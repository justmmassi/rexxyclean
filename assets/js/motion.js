(() => {
    const scriptUrl = document.currentScript?.src || window.location.href;
    const imageBase = new URL("../img/", scriptUrl);
    const photos = {
        residential: {
            file: "home-cleaning.webp",
            width: 1600,
            height: 1067,
            en: "A cleaner vacuuming a sofa in a lived-in living room.",
            fr: "Une personne passe l'aspirateur près d'un canapé dans un salon habité.",
        },
        deep: {
            file: "gloves-spray.webp",
            width: 1600,
            height: 1067,
            en: "Yellow cleaning gloves and supplies arranged beside an armchair.",
            fr: "Des gants de nettoyage jaunes et des produits posés près d'un fauteuil.",
        },
        commercial: {
            file: "office-cleaning.webp",
            width: 1600,
            height: 1067,
            en: "A person wiping down an office desk with a cleaning cloth.",
            fr: "Une personne essuie un bureau avec un chiffon de nettoyage.",
        },
        move: {
            file: "move-out.webp",
            width: 1067,
            height: 1600,
            en: "A mover carries a box through a bright, mostly empty apartment.",
            fr: "Une personne transporte un carton dans un appartement lumineux presque vide.",
        },
        rental: {
            file: "rental-bed.webp",
            width: 1600,
            height: 1067,
            en: "A neatly made blue-and-white guest bed with fresh towels.",
            fr: "Un lit d'invité bleu et blanc soigneusement préparé avec des serviettes propres.",
        },
        maintenance: {
            file: "mop-floor.webp",
            width: 1067,
            height: 1600,
            en: "A mop being used on a wooden floor in a bright room.",
            fr: "Une serpillière nettoie un plancher de bois dans une pièce lumineuse.",
        },
        livingRoom: {
            file: "bright-living-room.webp",
            width: 1600,
            height: 1068,
            en: "A bright, tidy living room with a soft grey sofa and indoor plants.",
            fr: "Un salon lumineux et rangé avec un canapé gris clair et des plantes.",
        },
        office: {
            file: "modern-office.webp",
            width: 1600,
            height: 1077,
            en: "A bright, modern open-plan office with desks and blue chairs.",
            fr: "Un bureau moderne et lumineux avec des postes de travail et des chaises bleues.",
        },
        towels: {
            file: "folded-towels.webp",
            width: 1067,
            height: 1600,
            en: "A stack of neatly folded white towels.",
            fr: "Une pile de serviettes blanches soigneusement pliées.",
        },
        team: {
            file: "cleaning-team.webp",
            width: 1067,
            height: 1600,
            en: "Two cleaning professionals in dark uniforms smiling while they work.",
            fr: "Deux professionnelles du nettoyage en uniforme foncé sourient pendant leur travail.",
        },
        before: {
            file: "room-before.webp",
            width: 1067,
            height: 1600,
            en: "A person sweeps gold confetti scattered across a wooden floor.",
            fr: "Une personne balaie des confettis dorés éparpillés sur un plancher de bois.",
        },
        after: {
            file: "bright-living-room.webp",
            width: 1600,
            height: 1068,
            en: "A bright, clean living room with a tidy floor.",
            fr: "Un salon lumineux et propre avec un plancher propre.",
        },
    };

    const setBilingualText = (element, en, fr) => {
        element.dataset.motionEn = en;
        element.dataset.motionFr = fr;
    };

    const applyLanguage = language => {
        const locale = language === "fr" ? "fr" : "en";
        document.querySelectorAll("[data-motion-en][data-motion-fr]").forEach(element => {
            element.textContent = element.dataset[locale === "fr" ? "motionFr" : "motionEn"];
        });
        document.querySelectorAll("[data-motion-aria-en][data-motion-aria-fr]").forEach(element => {
            element.setAttribute("aria-label", element.dataset[locale === "fr" ? "motionAriaFr" : "motionAriaEn"]);
        });
        document.querySelectorAll("[data-motion-value-en][data-motion-value-fr]").forEach(element => {
            element.setAttribute("aria-valuetext", element.dataset[locale === "fr" ? "motionValueFr" : "motionValueEn"]);
        });
        document.querySelectorAll("img[data-motion-alt-en][data-motion-alt-fr]").forEach(image => {
            image.alt = image.dataset[locale === "fr" ? "motionAltFr" : "motionAltEn"];
        });
        document.querySelectorAll(".motion-progress-steps span").forEach((step, index) => {
            step.textContent = locale === "fr" ? ["Nettoyage", "Extras", "Vos détails"][index] : ["Cleaning", "Extras", "Your details"][index];
        });
        document.querySelectorAll(".motion-booking-progress").forEach(progress => {
            const stage = Number(progress.dataset.stage || "1");
            const label = locale === "fr" ? `Étape ${stage} sur 3` : `Step ${stage} of 3`;
            progress.querySelector(".motion-progress-caption").textContent = label;
            progress.setAttribute("aria-valuetext", label);
        });
    };

    const getInitialLanguage = () => {
        if (document.documentElement.lang.toLowerCase().startsWith("fr")) {
            return "fr";
        }
        try {
            return window.localStorage.getItem("bexxy-language") === "fr" ? "fr" : "en";
        } catch (error) {
            console.error("Could not read the saved language preference.", error);
            return "en";
        }
    };

    const applyPhoto = (image, photo) => {
        if (!image || image.dataset.motionPhoto === photo.file) {
            return;
        }
        image.src = new URL(photo.file, imageBase).href;
        image.width = photo.width;
        image.height = photo.height;
        image.loading = "lazy";
        image.decoding = "async";
        image.dataset.motionPhoto = photo.file;
        image.dataset.motionAltEn = photo.en;
        image.dataset.motionAltFr = photo.fr;
    };

    const setUpPhotos = () => {
        document.querySelectorAll(".service-card, .service-detail-card").forEach(card => {
            const link = card.querySelector('a[href*="service="]');
            const image = card.querySelector("img");
            if (!link || !image) {
                return;
            }
            const service = new URL(link.href, window.location.href).searchParams.get("service");
            if (service && photos[service]) {
                const photo = service === "commercial" && card.classList.contains("service-card")
                    ? photos.office
                    : service === "rental" && card.classList.contains("service-detail-card")
                        ? photos.towels
                        : photos[service];
                applyPhoto(image, photo);
                card.classList.add("motion-enhanced");
            }
        });

        applyPhoto(document.querySelector(".service-page-hero-image img"), photos.livingRoom);
        applyPhoto(document.querySelector(".about-journey-image img"), photos.team);
    };

    const makeImage = (photo, className) => {
        const image = document.createElement("img");
        image.className = className;
        image.width = photo.width;
        image.height = photo.height;
        image.loading = "lazy";
        image.decoding = "async";
        image.src = new URL(photo.file, imageBase).href;
        image.dataset.motionAltEn = photo.en;
        image.dataset.motionAltFr = photo.fr;
        return image;
    };

    const observeReveal = element => {
        element.classList.add("motion-reveal");
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            element.classList.add("is-visible");
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
        observer.observe(element);
    };

    const makeBeforeAfter = (pageType, insertionPoint) => {
        if (!insertionPoint) {
            return;
        }
        const section = document.createElement("section");
        section.className = "motion-before-after";
        section.setAttribute("aria-labelledby", `motion-${pageType}-comparison-heading`);

        const copy = document.createElement("div");
        copy.className = "motion-before-after-copy";
        const eyebrow = document.createElement("div");
        eyebrow.className = "eyebrow";
        setBilingualText(eyebrow, "A closer look", "Un aperçu");
        const heading = document.createElement("h2");
        heading.id = `motion-${pageType}-comparison-heading`;
        setBilingualText(heading, "Small details make a difference.", "Les petits détails font la différence.");
        const description = document.createElement("p");
        setBilingualText(
            description,
            "This illustrative comparison is not a before-and-after of Bexxy's work. Explore it with the slider.",
            "Cette comparaison est illustrative et ne montre pas un résultat du travail de Bexxy. Explorez-la avec le curseur."
        );
        copy.append(eyebrow, heading, description);

        const frame = document.createElement("div");
        frame.className = "motion-ba-frame";
        frame.style.setProperty("--motion-split", "50%");
        frame.append(makeImage(photos.before, "motion-ba-before"));
        const afterLayer = document.createElement("div");
        afterLayer.className = "motion-ba-after";
        afterLayer.append(makeImage(photos.after, "motion-ba-after-image"));
        frame.append(afterLayer);

        const beforeLabel = document.createElement("span");
        beforeLabel.className = "motion-ba-label motion-ba-label-before";
        setBilingualText(beforeLabel, "Before", "Avant");
        const afterLabel = document.createElement("span");
        afterLabel.className = "motion-ba-label motion-ba-label-after";
        setBilingualText(afterLabel, "After", "Après");
        const divider = document.createElement("span");
        divider.className = "motion-ba-divider";
        divider.setAttribute("aria-hidden", "true");
        const handle = document.createElement("span");
        handle.className = "motion-ba-handle";
        handle.setAttribute("aria-hidden", "true");
        handle.textContent = "↔";
        const range = document.createElement("input");
        range.className = "motion-ba-range";
        range.type = "range";
        range.min = "0";
        range.max = "100";
        range.value = "50";
        range.setAttribute("role", "slider");
        range.dataset.motionAriaEn = "Drag to compare the room before and after.";
        range.dataset.motionAriaFr = "Faites glisser pour comparer la pièce avant et après.";
        range.setAttribute("aria-label", range.dataset.motionAriaEn);
        range.dataset.motionValueEn = "50% comparison";
        range.dataset.motionValueFr = "Comparaison à 50 %";
        range.setAttribute("aria-valuetext", range.dataset.motionValueEn);
        frame.append(beforeLabel, afterLabel, divider, handle, range);
        range.addEventListener("input", () => {
            const split = `${range.value}%`;
            frame.style.setProperty("--motion-split", split);
            range.setAttribute(
                "aria-valuetext",
                document.documentElement.lang.toLowerCase().startsWith("fr")
                    ? `Comparaison à ${range.value} %`
                    : `${range.value}% comparison`
            );
        });
        section.append(copy, frame);
        insertionPoint.before(section);
        observeReveal(section);
    };

    const setUpComparisons = () => {
        const aboutPage = document.querySelector(".about-page");
        if (aboutPage) {
            makeBeforeAfter("about", aboutPage.querySelector(".about-bottom-cta"));
        }
        const servicePage = document.querySelector(".service-listing");
        if (servicePage) {
            makeBeforeAfter("services", servicePage.nextElementSibling);
        }
    };

    const setUpContactPhoto = () => {
        const hero = document.querySelector(".contact-page-hero");
        if (!hero) {
            return;
        }
        const figure = document.createElement("figure");
        figure.className = "motion-team-figure";
        figure.append(makeImage(photos.team, "motion-team-image"));
        const caption = document.createElement("figcaption");
        setBilingualText(caption, "Thoughtful care for the spaces you use every day.", "Un soin attentionné pour les espaces que vous utilisez chaque jour.");
        figure.append(caption);
        hero.classList.add("motion-has-team");
        hero.append(figure);
        observeReveal(figure);
    };

    const setUpHeadlines = () => {
        document.querySelectorAll(".hero-copy h1, .about-hero-copy h1, .service-page-hero-copy h1, .booking-heading h1, .contact-page-hero h1").forEach(heading => {
            let line = 0;
            Array.from(heading.childNodes).forEach(node => {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                    const wrapper = document.createElement("span");
                    wrapper.className = "motion-headline-line";
                    wrapper.style.setProperty("--motion-delay", `${line * 140}ms`);
                    wrapper.textContent = node.textContent;
                    heading.replaceChild(wrapper, node);
                    line += 1;
                } else if (node instanceof Element && node.classList.contains("headline-accent")) {
                    node.classList.add("motion-headline-line");
                    node.style.setProperty("--motion-delay", `${line * 140}ms`);
                    line += 1;
                }
            });
        });

        const heroArt = document.querySelector(".hero-art");
        if (heroArt) {
            heroArt.classList.add("motion-ready");
            const bubbles = document.createElement("div");
            bubbles.className = "motion-bubbles";
            bubbles.setAttribute("aria-hidden", "true");
            bubbles.append(document.createElement("span"), document.createElement("span"), document.createElement("span"));
            heroArt.prepend(bubbles);
        }
    };

    const setUpCounters = () => {
        const counters = Array.from(document.querySelectorAll(".about-hero-stats strong"))
            .filter(counter => /^\d+$/.test(counter.textContent.trim()));
        if (!counters.length) {
            return;
        }
        const animate = counter => {
            const target = Number(counter.textContent.trim());
            const start = performance.now();
            const duration = 800;
            const update = now => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - (1 - progress) ** 3;
                counter.textContent = String(Math.round(target * eased));
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = String(target);
                }
            };
            requestAnimationFrame(update);
        };
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }
                animate(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.6 });
        counters.forEach(counter => observer.observe(counter));
    };

    const setUpBookingProgress = () => {
        const form = document.querySelector("#booking-form");
        if (!form) {
            return;
        }
        const steps = Array.from(form.querySelectorAll(".booking-group"));
        if (steps.length !== 3) {
            return;
        }
        const progress = document.createElement("div");
        progress.className = "motion-booking-progress";
        progress.dataset.stage = "1";
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-valuemin", "1");
        progress.setAttribute("aria-valuemax", "3");
        progress.setAttribute("aria-valuenow", "1");
        const topline = document.createElement("div");
        topline.className = "motion-progress-topline";
        const caption = document.createElement("span");
        caption.className = "motion-progress-caption";
        const count = document.createElement("span");
        count.className = "motion-progress-count";
        const track = document.createElement("div");
        track.className = "motion-progress-track";
        const fill = document.createElement("span");
        fill.className = "motion-progress-fill";
        track.append(fill);
        const stepsLine = document.createElement("div");
        stepsLine.className = "motion-progress-steps";
        ["Cleaning", "Extras", "Your details"].forEach((label, index) => {
            const step = document.createElement("span");
            step.dataset.motionStep = String(index + 1);
            step.textContent = label;
            stepsLine.append(step);
        });
        topline.append(caption, count);
        progress.append(topline, track, stepsLine);
        form.prepend(progress);

        const requiredFields = steps.map(step => Array.from(step.querySelectorAll("input[required], select[required], textarea[required]")));
        const update = event => {
            let stage = event?.target instanceof Element
                ? steps.indexOf(event.target.closest(".booking-group"))
                : -1;
            if (stage < 0) {
                const firstIncomplete = requiredFields.findIndex(fields => fields.some(field => !field.checkValidity()));
                stage = firstIncomplete < 0 ? 2 : firstIncomplete;
            }
            stage = Math.max(0, Math.min(stage, 2));
            const value = stage + 1;
            progress.dataset.stage = String(value);
            progress.setAttribute("aria-valuenow", String(value));
            count.textContent = `${String(value).padStart(2, "0")} / 03`;
            fill.style.transform = `scaleX(${value / 3})`;
            stepsLine.querySelectorAll("span").forEach((step, index) => {
                if (index + 1 === value) {
                    step.setAttribute("aria-current", "step");
                } else {
                    step.removeAttribute("aria-current");
                }
            });
            applyLanguage(document.documentElement.lang.toLowerCase().startsWith("fr") ? "fr" : "en");
        };
        form.addEventListener("focusin", update);
        form.addEventListener("input", update);
        form.addEventListener("change", update);
        update();
    };

    const setUpSuccessState = () => {
        const alert = document.querySelector(".booking-alert-success");
        if (!alert) {
            return;
        }
        const mark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        mark.classList.add("motion-success-mark");
        mark.setAttribute("viewBox", "0 0 32 32");
        mark.setAttribute("aria-hidden", "true");
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "16");
        circle.setAttribute("cy", "16");
        circle.setAttribute("r", "13");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", "m9 16 5 5 9-10");
        mark.append(circle, path);
        alert.prepend(mark);
        for (let index = 0; index < 3; index += 1) {
            const sparkle = document.createElement("span");
            sparkle.className = "motion-success-sparkle";
            sparkle.dataset.sparkle = String(index + 1);
            sparkle.setAttribute("aria-hidden", "true");
            sparkle.textContent = "✦";
            alert.append(sparkle);
        }
    };

    const setUpButtons = () => {
        document.addEventListener("click", event => {
            if (!(event.target instanceof Element)) {
                return;
            }
            const button = event.target.closest(".button, .nav-cta, .booking-form button");
            if (!button || button.disabled) {
                return;
            }
            const bounds = button.getBoundingClientRect();
            const ripple = document.createElement("span");
            ripple.className = "motion-ripple";
            ripple.style.left = `${event.detail ? event.clientX - bounds.left : bounds.width / 2}px`;
            ripple.style.top = `${event.detail ? event.clientY - bounds.top : bounds.height / 2}px`;
            button.append(ripple);
            window.setTimeout(() => ripple.remove(), 600);
        });
    };

    const header = document.querySelector(".site-header");
    if (header) {
        header.classList.add("motion-sticky-header");
        const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
        window.addEventListener("scroll", updateHeader, { passive: true });
        updateHeader();
    }

    setUpPhotos();
    setUpComparisons();
    setUpContactPhoto();
    setUpHeadlines();
    setUpCounters();
    setUpBookingProgress();
    setUpSuccessState();
    setUpButtons();
    applyLanguage(getInitialLanguage());

    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) {
            return;
        }
        const languageButton = event.target.closest("button[data-language]");
        if (languageButton) {
            window.setTimeout(() => applyLanguage(languageButton.dataset.language), 0);
        }
    });
})();
