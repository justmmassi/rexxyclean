(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isNavigating = false;

    const setupResponsiveNavigation = () => {
        const header = document.querySelector(".site-header");
        const navigation = header?.querySelector(".primary-nav");
        if (!header || !navigation) {
            return;
        }

        if (!navigation.id) {
            navigation.id = "primary-navigation";
        }

        const toggle = document.createElement("button");
        toggle.className = "nav-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-label", "Toggle navigation menu");
        toggle.setAttribute("aria-controls", navigation.id);
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<span></span><span></span><span></span>';
        header.classList.add("has-responsive-nav");
        header.insertBefore(toggle, navigation);

        const closeMenu = () => {
            header.classList.remove("menu-open");
            toggle.setAttribute("aria-expanded", "false");
        };

        toggle.addEventListener("click", () => {
            const isExpanded = toggle.getAttribute("aria-expanded") !== "true";
            header.classList.toggle("menu-open", isExpanded);
            toggle.setAttribute("aria-expanded", String(isExpanded));
        });

        navigation.addEventListener("click", event => {
            if (event.target instanceof Element && event.target.closest("a[href]")) {
                closeMenu();
            }
        });

        document.addEventListener("click", event => {
            if (
                header.classList.contains("menu-open")
                && event.target instanceof Node
                && !header.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && header.classList.contains("menu-open")) {
                closeMenu();
                toggle.focus();
            }
        });

        const desktopViewport = window.matchMedia("(min-width: 901px)");
        const closeOnDesktop = event => {
            if (event.matches) {
                closeMenu();
            }
        };
        if (typeof desktopViewport.addEventListener === "function") {
            desktopViewport.addEventListener("change", closeOnDesktop);
        } else {
            desktopViewport.addListener(closeOnDesktop);
        }
    };

    const setupScrollReveals = () => {
        if (reducedMotion.matches || !("IntersectionObserver" in window)) {
            return;
        }

        const targets = document.querySelectorAll([
            ".hero-copy",
            ".hero-art",
            ".trust-bar",
            ".services-section > .section-heading",
            ".service-card",
            ".how-intro",
            ".steps > .step",
            ".home-service-guide",
            ".home-faq",
            ".home-contact",
            ".content-page > section:not(.service-listing)",
            ".service-listing > h2",
            ".service-detail-card",
        ].join(", "));

        if (!targets.length) {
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

        targets.forEach(target => {
            target.classList.add("motion-reveal");
            observer.observe(target);
        });
    };

    setupResponsiveNavigation();
    setupScrollReveals();

    const motionScript = document.createElement("script");
    motionScript.src = new URL("assets/js/motion.js?v=2", document.baseURI).href;
    motionScript.async = true;
    document.head.append(motionScript);

    const clearTransition = () => {
        document.querySelectorAll(".page-transition").forEach(transition => transition.remove());
        isNavigating = false;
    };

    window.addEventListener("pageshow", clearTransition);
    window.addEventListener("pagehide", clearTransition);

    document.addEventListener("click", event => {
        if (!(event.target instanceof Element) || event.defaultPrevented || reducedMotion.matches) {
            return;
        }

        const link = event.target.closest("a[href]");
        if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) {
            return;
        }

        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const rawHref = link.getAttribute("href");
        if (!rawHref || rawHref.startsWith("#")) {
            return;
        }

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.href === window.location.href) {
            return;
        }

        event.preventDefault();
        if (isNavigating) {
            return;
        }
        isNavigating = true;
        window.setTimeout(() => {
            isNavigating = false;
        }, 1500);

        const transition = document.createElement("div");
        transition.className = "page-transition";
        transition.setAttribute("aria-hidden", "true");
        document.body.append(transition);
        window.setTimeout(() => window.location.assign(destination.href), 200);
    });
})();
