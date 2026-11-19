(() => {
    const carousel = document.querySelector(".service-carousel");
    const slider = carousel?.querySelector(".service-detail-grid.swiper");

    if (!carousel || !slider || typeof window.Swiper !== "function") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resumeTimer = 0;

    const swiper = new window.Swiper(slider, {
        effect: reducedMotion.matches ? "slide" : "coverflow",
        speed: reducedMotion.matches ? 220 : 700,
        loop: true,
        centeredSlides: true,
        slidesPerView: 1,
        spaceBetween: 18,
        slideToClickedSlide: true,
        watchSlidesProgress: true,
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        coverflowEffect: {
            rotate: -25,
            stretch: 0,
            depth: 110,
            modifier: 1,
            scale: 0.85,
            slideShadows: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            960: {
                slidesPerView: 3,
                spaceBetween: 24,
            },
        },
        navigation: {
            prevEl: carousel.querySelector(".service-carousel-prev"),
            nextEl: carousel.querySelector(".service-carousel-next"),
        },
        pagination: {
            el: carousel.querySelector(".service-carousel-pagination"),
            clickable: true,
            bulletElement: "button",
        },
        a11y: {
            enabled: true,
            prevSlideMessage: "Previous service",
            nextSlideMessage: "Next service",
            paginationBulletMessage: "Go to service {{index}}",
            slideLabelMessage: "{{index}} of {{slidesLength}}",
        },
        autoplay: reducedMotion.matches ? false : {
            delay: 4000,
            disableOnInteraction: false,
            waitForTransition: true,
        },
    });

    const resumeAutoplay = () => {
        if (reducedMotion.matches || !swiper.autoplay) return;
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
            const hoverPauses = window.matchMedia("(hover: hover)").matches && carousel.matches(":hover");
            if (!document.hidden && !hoverPauses && swiper.autoplay) swiper.autoplay.start();
        }, 3200);
    };

    const pauseAutoplay = () => {
        if (reducedMotion.matches || !swiper.autoplay) return;
        window.clearTimeout(resumeTimer);
        swiper.autoplay.stop();
    };

    carousel.addEventListener("pointerdown", pauseAutoplay);
    carousel.addEventListener("pointerup", resumeAutoplay);
    carousel.addEventListener("pointercancel", resumeAutoplay);
    carousel.addEventListener("mouseenter", pauseAutoplay);
    carousel.addEventListener("mouseleave", resumeAutoplay);
    carousel.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            pauseAutoplay();
            resumeAutoplay();
        }
    });

    swiper.on("touchStart", pauseAutoplay);
    swiper.on("touchEnd", resumeAutoplay);
})();
