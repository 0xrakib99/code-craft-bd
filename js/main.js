
/* =========================================
   CODE CRAFT BD
   PREMIUM MAIN JAVASCRIPT
========================================= */

(() => {
    "use strict";

    /* =====================================
       DOM READY
    ===================================== */

    const init = () => {

        /* =====================================
           1. DYNAMIC COPYRIGHT YEAR
        ===================================== */

        const yearElement = document.getElementById("year");

        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }


        /* =====================================
           2. ACTIVE NAVIGATION
        ===================================== */

        const sections = document.querySelectorAll(
            "main section[id]"
        );

        const navItems = document.querySelectorAll(
            '.nav-links a[href^="#"]'
        );

        if ("IntersectionObserver" in window && sections.length) {

            const sectionObserver = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        const sectionId = entry.target.id;

                        navItems.forEach(link => {

                            const isActive =
                                link.getAttribute("href") === `#${sectionId}`;

                            link.classList.toggle("active", isActive);

                            if (isActive) {
                                link.setAttribute("aria-current", "location");
                            } else {
                                link.removeAttribute("aria-current");
                            }

                        });

                    });

                },
                {
                    rootMargin: "-25% 0px -65% 0px",
                    threshold: 0
                }
            );

            sections.forEach(section => {
                sectionObserver.observe(section);
            });

        }


        /* =====================================
           3. SMOOTH NAVIGATION SCROLL
        ===================================== */

        document.querySelectorAll('a[href^="#"]').forEach(link => {

            link.addEventListener("click", event => {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });

            });

        });


        /* =====================================
           4. PROJECT CARD SPOTLIGHT
        ===================================== */

        const projectCards = document.querySelectorAll(".project");

        const finePointer = window.matchMedia(
            "(pointer: fine)"
        ).matches;

        if (finePointer) {

            projectCards.forEach(card => {

                card.addEventListener("pointermove", event => {

                    const rect = card.getBoundingClientRect();

                    const mouseX = event.clientX - rect.left;
                    const mouseY = event.clientY - rect.top;

                    card.style.setProperty(
                        "--mouse-x",
                        `${mouseX}px`
                    );

                    card.style.setProperty(
                        "--mouse-y",
                        `${mouseY}px`
                    );

                });

            });

        }


        /* =====================================
           5. BACK TO TOP
        ===================================== */

        const backTop = document.querySelector(".back-top");

        if (backTop) {

            backTop.addEventListener("click", event => {

                const href = backTop.getAttribute("href");

                if (href === "#" || !href) {

                    event.preventDefault();

                    window.scrollTo({
                        top: 0,
                        behavior: window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches ? "auto" : "smooth"
                    });

                }

            });

        }


        /* =====================================
           6. MOBILE MENU CLOSE ON CLICK
        ===================================== */

        const mobileNav = document.querySelector(".nav-links");
        const menuToggle = document.querySelector(".menu-toggle");

        if (mobileNav && menuToggle) {

            mobileNav.querySelectorAll("a").forEach(link => {

                link.addEventListener("click", () => {

                    mobileNav.classList.remove("open");
                    menuToggle.classList.remove("active");

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                });

            });

        }


        /* =====================================
           7. CLOSE MOBILE MENU ON OUTSIDE CLICK
        ===================================== */

        document.addEventListener("click", event => {

            if (!mobileNav || !menuToggle) return;

            const clickedInside =
                mobileNav.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {

                mobileNav.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });


        /* =====================================
           8. CLOSE MOBILE MENU ON ESCAPE
        ===================================== */

        document.addEventListener("keydown", event => {

            if (event.key !== "Escape") return;

            if (!mobileNav || !menuToggle) return;

            mobileNav.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.focus();

        });


        /* =====================================
           9. INITIALIZE PAGE
        ===================================== */

        document.documentElement.classList.add("js-ready");

        console.log(
            "%c CODE CRAFT BD ",
            "background:#8b5cf6;color:#fff;padding:8px 14px;border-radius:5px;font-weight:bold;"
        );

        console.log(
            "Main JavaScript initialized successfully!"
        );

    };


    /* =====================================
       START APPLICATION
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", init, {
            once: true
        });

    } else {

        init();

    }

})();

