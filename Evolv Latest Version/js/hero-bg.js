/* ==============================
   EVOLV - HERO "DATA WAVE" BACKGROUND
   A slowly moving surface of glowing dots, drawn on a canvas.
   - Fewer dots on small screens
   - Pauses when the hero is off screen or the tab is hidden
   - Draws one still frame for people who prefer reduced motion
================================ */

(function () {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let dpr = 1;
    let cols = 110;
    let rows = 50;
    let running = false;
    let visible = true;
    let frameId = 0;
    let startTime = performance.now();

    function resize() {
        const rect = canvas.getBoundingClientRect();
        const small = rect.width < 700;

        dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
        cols = small ? 60 : rect.width < 1100 ? 90 : 110;
        rows = small ? 34 : 50;

        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
    }

    function draw(seconds) {
        const W = canvas.width;
        const H = canvas.height;
        const t = seconds * 0.35;
        const f = H * 0.38;
        const camH = 1.6;
        const spread = W / H < 0.8 ? 2.6 : 1.6; // widen the field on tall phone screens

        ctx.clearRect(0, 0, W, H);

        for (let j = 0; j < rows; j++) {
            const z = 1.2 + j * (11 / rows);
            const fade = Math.max(0, 1 - j / rows);

            for (let i = 0; i < cols; i++) {
                const X = (i - cols / 2) * (25 / cols);
                const Y =
                    Math.sin(X * 0.55 + t) * 0.45 +
                    Math.cos(z * 0.7 - t * 0.8) * 0.35 +
                    Math.sin((X + z) * 0.3 + t * 0.5) * 0.25;

                const sx = W / 2 + (X / z) * f * spread;
                if (sx < -10 || sx > W + 10) continue;
                const sy = H * 0.52 + ((camH - Y * 0.8) / z) * f;

                const lift = (Y + 1) / 2;
                const alpha = Math.min(1, fade * (0.45 + 0.75 * lift));
                const size = Math.max(1, 3.2 / z) * dpr;

                ctx.fillStyle =
                    "rgba(" + ((120 + 100 * lift) | 0) + "," + ((200 + 40 * lift) | 0) + ",255," + alpha.toFixed(3) + ")";
                ctx.fillRect(sx, sy, size, size);
            }
        }
    }

    function loop(now) {
        if (!running) return;
        draw((now - startTime) / 1000);
        frameId = requestAnimationFrame(loop);
    }

    function update() {
        const shouldRun = visible && !document.hidden && !reduceMotion.matches;

        if (shouldRun && !running) {
            running = true;
            frameId = requestAnimationFrame(loop);
        } else if (!shouldRun && running) {
            running = false;
            cancelAnimationFrame(frameId);
        }

        if (reduceMotion.matches) {
            draw(8);
        }
    }

    resize();
    draw(0);

    window.addEventListener("resize", () => {
        resize();
        if (!running) draw(reduceMotion.matches ? 8 : (performance.now() - startTime) / 1000);
    });

    document.addEventListener("visibilitychange", update);

    if (reduceMotion.addEventListener) {
        reduceMotion.addEventListener("change", update);
    }

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            update();
        }).observe(canvas);
    }

    update();
})();
