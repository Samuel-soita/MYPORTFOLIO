import { useEffect, useRef } from 'react';

/*
 * A dense, slowly turning spiral galaxy with orbital rings, drawn on one canvas behind the page.
 * - Background: ~2,000 twinkling field stars + soft nebula clouds (pre-rendered once per resize).
 * - Galaxy: a bright core and ~5,000 stars in four spiral arms; inner stars orbit faster (differential rotation).
 * - Rings: tilted elliptical orbit rings with glowing "moons" travelling along them.
 * Respects prefers-reduced-motion (one still frame), pauses while the tab is hidden, and caps the pixel ratio.
 */

type GStar = { r: number; a: number; size: number; bucket: number; speed: number };
type FStar = { x: number; y: number; size: number; base: number; phase: number; tw: number; color: string };

/* Night sky (dark mode) and daylight sky (light mode): same galaxy, palettes tuned for each background. */
const THEMES = {
    dark: {
        arms: ['#9be7ff', '#c4b5fd', '#f0abfc', '#ffffff', '#67e8f9', '#a5b4fc'],
        core: ['#fff7d6', '#ffe4b5', '#ffffff', '#fde68a'],
        field: ['#ffffff', '#ffffff', '#ffffff', '#cfe9ff', '#e9d5ff', '#fff1c1'],
        sky: ['#0f0b24', '#080712', '#040407'],
        clouds: ['rgba(124, 58, 237, 0.16)', 'rgba(6, 182, 212, 0.11)', 'rgba(236, 72, 153, 0.09)', 'rgba(59, 130, 246, 0.08)', 'rgba(147, 51, 234, 0.07)'],
        glow: ['rgba(255, 240, 210, 0.38)', 'rgba(250, 204, 140, 0.12)', 'rgba(167, 139, 250, 0.06)'],
        rings: ['0, 243, 255', '167, 139, 250', '240, 171, 252'],
        ringAlpha: [0.035, 0.2],
        fieldAlpha: 1,
        blend: 'lighter' as GlobalCompositeOperation,
    },
    light: {
        arms: ['#4f46e5', '#7c3aed', '#0e7490', '#db2777', '#334155', '#6366f1'],
        core: ['#b45309', '#d97706', '#92400e', '#7c3aed'],
        field: ['#475569', '#64748b', '#6366f1', '#8b5cf6', '#0ea5e9', '#94a3b8'],
        sky: ['#fbfaff', '#f3f4fb', '#e9ecf6'],
        clouds: ['rgba(167, 139, 250, 0.22)', 'rgba(103, 232, 249, 0.2)', 'rgba(244, 114, 182, 0.14)', 'rgba(147, 197, 253, 0.18)', 'rgba(196, 181, 253, 0.16)'],
        glow: ['rgba(251, 191, 36, 0.28)', 'rgba(251, 146, 60, 0.1)', 'rgba(167, 139, 250, 0.08)'],
        rings: ['14, 116, 144', '124, 58, 237', '219, 39, 119'],
        ringAlpha: [0.05, 0.32],
        fieldAlpha: 0.55,
        blend: 'source-over' as GlobalCompositeOperation,
    },
};
type Palette = (typeof THEMES)['dark'];
const themeNow = (): Palette => (document.documentElement.classList.contains('light') ? THEMES.light : THEMES.dark);

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const pick = <T,>(arr: T[]) => arr[(Math.random() * arr.length) | 0];

export const GalaxyBackground = () => {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let w = 0, h = 0, dpr = 1, R = 0;
        let pal: Palette = themeNow();
        let field: FStar[] = [];
        let galaxy: GStar[] = [];
        let buckets: string[] = [];          // one fillStyle per (colour, brightness) pair
        let byBucket: GStar[][] = [];
        let backdrop: HTMLCanvasElement | null = null;
        let raf = 0;
        let t = 0;
        let last = performance.now();

        const build = () => {
            pal = themeNow();
            dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            R = Math.max(w, h) * (w < 768 ? 0.55 : 0.42);

            const area = w * h;
            const allField = Array.from({ length: Math.min(2600, Math.round(area / 650)) }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                size: Math.random() < 0.94 ? rand(0.35, 1.05) : rand(1.1, 1.9),
                base: rand(0.25, 0.95),
                phase: rand(0, Math.PI * 2),
                tw: rand(0.6, 2.2),
                color: pick(pal.field),
            }));
            field = allField.slice(0, 350);
            const staticField = allField.slice(350);

            const N = w < 768 ? 2600 : 5200;
            const ARMS = 4;
            const LEVELS = [0.3, 0.5, 0.7, 0.95];
            buckets = [];
            const bucketOf = (color: string, alpha: number) => {
                const lv = LEVELS.reduce((best, l) => (Math.abs(l - alpha) < Math.abs(best - alpha) ? l : best), LEVELS[0]);
                const hex = color.replace('#', '');
                const key = `rgba(${parseInt(hex.slice(0, 2), 16)}, ${parseInt(hex.slice(2, 4), 16)}, ${parseInt(hex.slice(4, 6), 16)}, ${lv})`;
                let i = buckets.indexOf(key);
                if (i < 0) { buckets.push(key); i = buckets.length - 1; }
                return i;
            };
            galaxy = Array.from({ length: N }, (_, i) => {
                const core = i < N * 0.22;
                const r = core ? Math.abs(gauss()) * R * 0.2 : Math.pow(Math.random(), 0.7) * R;
                const arm = i % ARMS;
                const spiral = (r / R) * 4.2; // how tightly the arms wind
                const spread = core ? rand(0, Math.PI * 2) : gauss() * (0.2 + (1 - r / R) * 0.18);
                return {
                    r,
                    a: (arm / ARMS) * Math.PI * 2 + spiral + spread,
                    size: core ? rand(0.5, 1.6) : Math.random() < 0.9 ? rand(0.4, 1.2) : rand(1.2, 2.1),
                    bucket: bucketOf(core ? pick(pal.core) : pick(pal.arms), core ? rand(0.55, 1) : rand(0.25, 0.9) * (1 - (r / R) * 0.55)),
                    speed: 0.05 / Math.sqrt(Math.max(r / R, 0.04)),
                };
            });
            byBucket = buckets.map(() => []);
            for (const g of galaxy) byBucket[g.bucket].push(g);

            // static backdrop: deep-space gradient + nebula clouds
            backdrop = document.createElement('canvas');
            backdrop.width = canvas.width;
            backdrop.height = canvas.height;
            const b = backdrop.getContext('2d')!;
            b.scale(dpr, dpr);
            const bg = b.createRadialGradient(w * 0.68, h * 0.42, 0, w * 0.68, h * 0.42, Math.max(w, h));
            bg.addColorStop(0, pal.sky[0]);
            bg.addColorStop(0.45, pal.sky[1]);
            bg.addColorStop(1, pal.sky[2]);
            b.fillStyle = bg;
            b.fillRect(0, 0, w, h);
            const clouds: [number, number, number, string][] = [
                [0.72, 0.4, 0.55, pal.clouds[0]],
                [0.55, 0.62, 0.45, pal.clouds[1]],
                [0.86, 0.22, 0.35, pal.clouds[2]],
                [0.15, 0.85, 0.5, pal.clouds[3]],
                [0.1, 0.15, 0.4, pal.clouds[4]],
            ];
            for (const [cx, cy, cr, col] of clouds) {
                const g = b.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, cr * Math.max(w, h));
                g.addColorStop(0, col);
                g.addColorStop(1, 'rgba(0,0,0,0)');
                b.fillStyle = g;
                b.fillRect(0, 0, w, h);
            }
            for (const st of staticField) {
                b.globalAlpha = st.base * 0.85 * pal.fieldAlpha;
                b.fillStyle = st.color;
                b.fillRect(st.x, st.y, st.size, st.size);
            }
            b.globalAlpha = 1;
        };

        const TILT = -0.42;   // rotation of the galaxy plane on screen
        const INCL = 0.42;    // vertical squash: how edge-on the disc looks
        const cosT = Math.cos(TILT), sinT = Math.sin(TILT);

        const draw = () => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (backdrop) ctx.drawImage(backdrop, 0, 0, w, h);

            // field stars (twinkle)
            for (const s of field) {
                const a = s.base * pal.fieldAlpha * (0.65 + 0.35 * Math.sin(t * s.tw + s.phase));
                ctx.globalAlpha = a;
                ctx.fillStyle = s.color;
                ctx.fillRect(s.x, s.y, s.size, s.size);
            }

            // galaxy centre drifts gently with scroll (parallax)
            const scrollMax = Math.max(1, document.documentElement.scrollHeight - h);
            const p = window.scrollY / scrollMax;
            const cx = w * (w < 1024 ? 0.6 : 0.74);
            const cy = h * (0.5 + (p - 0.5) * 0.16);

            const project = (r: number, ang: number): [number, number] => {
                const x = Math.cos(ang) * r, y = Math.sin(ang) * r * INCL;
                return [cx + x * cosT - y * sinT, cy + x * sinT + y * cosT];
            };

            ctx.globalCompositeOperation = pal.blend;

            // core glow
            const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.32);
            core.addColorStop(0, pal.glow[0]);
            core.addColorStop(0.25, pal.glow[1]);
            core.addColorStop(0.6, pal.glow[2]);
            core.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 1;
            ctx.fillStyle = core;
            ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

            // orbital rings (back halves first would need sorting; additive blending keeps it clean)
            const rings = [
                { r: 0.52, color: pal.rings[0], width: 1.1, speed: 0.22, moons: 2 },
                { r: 0.74, color: pal.rings[1], width: 1.4, speed: -0.14, moons: 3 },
                { r: 1.02, color: pal.rings[2], width: 0.9, speed: 0.09, moons: 2 },
            ];
            for (const ring of rings) {
                const rr = ring.r * R;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(TILT);
                ctx.scale(1, INCL);
                ctx.beginPath();
                ctx.arc(0, 0, rr, 0, Math.PI * 2);
                ctx.restore();
                ctx.globalAlpha = 1;
                ctx.lineWidth = ring.width * 6;
                ctx.strokeStyle = `rgba(${ring.color}, ${pal.ringAlpha[0]})`;
                ctx.stroke();
                ctx.lineWidth = ring.width;
                ctx.strokeStyle = `rgba(${ring.color}, ${pal.ringAlpha[1]})`;
                ctx.stroke();
                for (let m = 0; m < ring.moons; m++) {
                    const [mx, my] = project(rr, t * ring.speed + (m / ring.moons) * Math.PI * 2);
                    const g = ctx.createRadialGradient(mx, my, 0, mx, my, 9);
                    g.addColorStop(0, `rgba(${ring.color}, 0.95)`);
                    g.addColorStop(1, `rgba(${ring.color}, 0)`);
                    ctx.fillStyle = g;
                    ctx.fillRect(mx - 9, my - 9, 18, 18);
                }
            }

            // spiral arms
            ctx.globalAlpha = 1;
            for (let bi = 0; bi < buckets.length; bi++) {
                ctx.fillStyle = buckets[bi];
                ctx.beginPath();
                for (const st of byBucket[bi]) {
                    const ang = st.a + t * st.speed;
                    const x = Math.cos(ang) * st.r, y = Math.sin(ang) * st.r * INCL;
                    ctx.rect(cx + x * cosT - y * sinT, cy + x * sinT + y * cosT, st.size, st.size);
                }
                ctx.fill();
            }

            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 1;
        };

        const loop = (now: number) => {
            t += Math.min(now - last, 50) / 1000;
            last = now;
            draw();
            raf = requestAnimationFrame(loop);
        };

        const start = () => {
            cancelAnimationFrame(raf);
            if (reduce) { draw(); return; }
            last = performance.now();
            raf = requestAnimationFrame(loop);
        };

        build();
        start();

        let resizeTimer: number | undefined;
        const onResize = () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => { build(); start(); }, 150);
        };
        const onVisibility = () => { if (document.hidden) cancelAnimationFrame(raf); else start(); };
        let lastTheme = pal;
        const themeWatch = new MutationObserver(() => {
            if (themeNow() !== lastTheme) { lastTheme = themeNow(); build(); start(); }
        });
        themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        const onScroll = () => { if (reduce) draw(); };
        window.addEventListener('resize', onResize);
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            cancelAnimationFrame(raf);
            window.clearTimeout(resizeTimer);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('visibilitychange', onVisibility);
            themeWatch.disconnect();
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
};
