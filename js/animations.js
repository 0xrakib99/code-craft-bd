
/* =========================================
   CODE CRAFT BD — SCROLL ANIMATIONS
========================================= */

(() => {
    const elements = document.querySelectorAll(
        ".reveal, .service-card, .project, .process-grid article"
    );

    if (!elements.length) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach(element => {
            element.classList.add("is-visible");
        });
        return;
    }

    elements.forEach((element, index) => {
        element.classList.add("reveal");

        const siblings = element.parentElement
            ? [...element.parentElement.children]
            : [];

        const position = siblings.indexOf(element);

        element.style.setProperty(
            "--reveal-delay",
            `${Math.max(0, position) * 100}ms`
        );
    });

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    elements.forEach(element => {
        observer.observe(element);
    });
})();
