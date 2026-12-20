
/* ==========================================
   CODE CRAFT BD
   PREMIUM GOLDEN FIRE SMOKE CURSOR
   Small Golden Head + 2cm Smoke Trail
========================================== */

(() => {
    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Desktop: mouse trail. Mobile/touch: finger trail + tap burst
    // (touch has no hover cursor, so the effect follows the finger).

    // Prevent duplicate cursor
    if (document.getElementById("golden-smoke-cursor")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "golden-smoke-cursor";

    Object.assign(canvas.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: "2147483647"
    });

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;

    let mouse = { x: -100, y: -100 };
    let lastMouse = { x: -100, y: -100 };

    let particles = [];

    const MAX_PARTICLES = 220;

    // Golden + Orange Fire Colors
    const colors = [
        "255, 190, 55",
        "255, 145, 25",
        "255, 110, 15",
        "255, 215, 100",
        "255, 165, 45",
        "255, 225, 145"
    ];

    // Canvas Resize
    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    // Create Fire Smoke Particle
    function createParticle(x, y, directionX, directionY) {

        const angle = Math.random() * Math.PI * 2;
        const spread = Math.random() * 1.1 + 0.3;

        particles.push({

            x,
            y,

            // Smoke moves away from cursor
            vx:
                Math.cos(angle) * spread -
                directionX * 0.25,

            vy:
                Math.sin(angle) * spread -
                directionY * 0.25,

            // Small smoke particles
            size: Math.random() * 3 + 2,

            growth: Math.random() * 0.08 + 0.04,

            alpha: Math.random() * 0.25 + 0.35,

            fade: Math.random() * 0.015 + 0.012,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ],

            rotation: Math.random() * Math.PI * 2,

            rotationSpeed: (Math.random() - 0.5) * 0.04,

            stretch: Math.random() * 1.5 + 1

        });

        if (particles.length > MAX_PARTICLES) {
            particles.shift();
        }
    }

    // Mouse Movement
    window.addEventListener("mousemove", (e) => {

        mouse.x = e.clientX;
        mouse.y = e.clientY;

        const dx = mouse.x - lastMouse.x;
        const dy = mouse.y - lastMouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 1) {

            const steps = Math.min(
                Math.ceil(distance / 3),
                18
            );

            for (let i = 0; i < steps; i++) {

                const progress = i / steps;

                const x = lastMouse.x + dx * progress;
                const y = lastMouse.y + dy * progress;

                createParticle(
                    x,
                    y,
                    dx / distance,
                    dy / distance
                );

                if (Math.random() > 0.45) {

                    createParticle(
                        x + (Math.random() - 0.5) * 5,
                        y + (Math.random() - 0.5) * 5,
                        dx / distance,
                        dy / distance
                    );

                }
            }
        }

        lastMouse.x = mouse.x;
        lastMouse.y = mouse.y;

    });

    // Touch: golden smoke follows the finger, burst on tap.
    // Passive listeners + pointer-events:none canvas: scrolling/taps unaffected.
    function touchTrail(touch) {
        mouse.x = touch.clientX;
        mouse.y = touch.clientY;

        const dx = mouse.x - lastMouse.x;
        const dy = mouse.y - lastMouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 1 && lastMouse.x >= 0) {
            const steps = Math.min(Math.ceil(distance / 3), 18);
            for (let i = 0; i < steps; i++) {
                const progress = i / steps;
                createParticle(
                    lastMouse.x + dx * progress,
                    lastMouse.y + dy * progress,
                    dx / distance,
                    dy / distance
                );
            }
        }

        lastMouse.x = mouse.x;
        lastMouse.y = mouse.y;
    }

    window.addEventListener("touchstart", (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        lastMouse.x = touch.clientX;
        lastMouse.y = touch.clientY;
        touchTrail(touch);
        // Tap burst of golden sparks
        for (let i = 0; i < 16; i++) {
            createParticle(touch.clientX, touch.clientY, 0, 0);
        }
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
        if (e.touches[0]) touchTrail(e.touches[0]);
    }, { passive: true });

    const endTouch = () => {
        // Hide golden head; existing smoke fades out on its own
        mouse.x = -100;
        mouse.y = -100;
        lastMouse.x = -100;
        lastMouse.y = -100;
    };

    window.addEventListener("touchend", endTouch, { passive: true });
    window.addEventListener("touchcancel", endTouch, { passive: true });


    // Draw Golden Orange Smoke
    function drawParticle(p) {

        ctx.save();

        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const radius = p.size * 2.2;

        const gradient = ctx.createRadialGradient(
            0, 0, 0,
            0, 0, radius
        );

        gradient.addColorStop(
            0,
            `rgba(${p.color}, ${p.alpha})`
        );

        gradient.addColorStop(
            0.35,
            `rgba(${p.color}, ${p.alpha * 0.55})`
        );

        gradient.addColorStop(
            0.7,
            `rgba(${p.color}, ${p.alpha * 0.15})`
        );

        gradient.addColorStop(
            1,
            "rgba(255, 120, 20, 0)"
        );

        ctx.scale(p.stretch, 1);

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Small Golden Cursor Head
    function drawGoldHead() {

        if (mouse.x < 0 || mouse.y < 0) return;

        ctx.save();

        // Golden Glow
        const glow = ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            12
        );

        glow.addColorStop(
            0,
            "rgba(255, 245, 190, 0.9)"
        );

        glow.addColorStop(
            0.3,
            "rgba(255, 200, 65, 0.5)"
        );

        glow.addColorStop(
            1,
            "rgba(255, 145, 20, 0)"
        );

        ctx.fillStyle = glow;

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Bright Golden Center
        const head = ctx.createRadialGradient(
            mouse.x - 0.5,
            mouse.y - 0.5,
            0,
            mouse.x,
            mouse.y,
            2.5
        );

        head.addColorStop(0, "#FFFFFF");
        head.addColorStop(0.4, "#FFF1A8");
        head.addColorStop(1, "#FFB52E");

        ctx.fillStyle = head;

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Main Animation Loop
    function animate() {

        ctx.clearRect(0, 0, width, height);

        for (let i = particles.length - 1; i >= 0; i--) {

            const p = particles[i];

            // Independent smoke movement
            p.x += p.vx;
            p.y += p.vy;

            // Natural slowdown
            p.vx *= 0.975;
            p.vy *= 0.975;

            // Expand and fade
            p.size += p.growth;
            p.alpha -= p.fade;

            // Smoke rotation
            p.rotation += p.rotationSpeed;

            drawParticle(p);

            // Remove invisible particles
            if (p.alpha <= 0.01) {
                particles.splice(i, 1);
            }
        }

        // Golden head always on top
        drawGoldHead();

        requestAnimationFrame(animate);
    }

    animate();

})();






















