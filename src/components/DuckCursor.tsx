import { useEffect, useRef, useState } from 'react';

/*
 * The duck IS the cursor on mouse / trackpad devices: its beak tip sits exactly on the pointer, so it aims like an
 * arrow. It faces the way you move, waddles while moving, grows over anything clickable and squishes on click.
 * Text fields keep the normal text caret (the duck hides there). Touch screens keep their default behaviour.
 * Position updates go straight to the DOM (no React re-render per mouse move), so it never lags behind the pointer.
 */

const SIZE = 30;          // rendered duck width/height in px
const BEAK_X = 29;        // beak tip inside the 30x30 box (facing right)
const BEAK_Y = 13;

const CLICKABLE = 'a, button, [role="button"], [role="tab"], summary, label, select, input[type="checkbox"], input[type="radio"]';
const TEXTY = 'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';

export const DuckCursor = () => {
    const [enabled, setEnabled] = useState(false);
    const wrap = useRef<HTMLDivElement>(null);
    const duck = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
        const update = () => setEnabled(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        root.classList.add('duck-cursor');

        let facing = 1;              // 1 = beak right, -1 = beak left
        let lastX = -100;
        let stopTimer: number | undefined;

        const place = (x: number, y: number) => {
            const el = wrap.current;
            if (!el) return;
            // keep the beak tip on the pointer whichever way the duck faces
            const left = facing === 1 ? x - BEAK_X : x - (SIZE - BEAK_X);
            el.style.transform = `translate3d(${left}px, ${y - BEAK_Y}px, 0)`;
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
            const d = duck.current;
            const dx = e.clientX - lastX;
            if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;
            lastX = e.clientX;
            root.style.setProperty('--mx', `${e.clientX}px`);
            root.style.setProperty('--my', `${e.clientY}px`);
            const card = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null;
            if (card) {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--x', `${e.clientX - r.left}px`);
                card.style.setProperty('--y', `${e.clientY - r.top}px`);
            }

            const target = e.target as Element | null;
            const overText = !!target?.closest?.(TEXTY);
            const overClick = !overText && !!target?.closest?.(CLICKABLE);
            if (d) {
                d.dataset.face = facing === 1 ? 'right' : 'left';
                d.dataset.hover = overClick ? 'true' : 'false';
                d.dataset.moving = 'true';
            }
            if (wrap.current) wrap.current.style.opacity = overText ? '0' : '1';
            place(e.clientX, e.clientY);
            window.clearTimeout(stopTimer);
            stopTimer = window.setTimeout(() => { if (duck.current) duck.current.dataset.moving = 'false'; }, 140);
        };
        const onDown = () => { if (duck.current) duck.current.dataset.press = 'true'; };
        const onUp = () => { if (duck.current) duck.current.dataset.press = 'false'; };
        const onLeave = () => { if (wrap.current) wrap.current.style.opacity = '0'; };

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerdown', onDown, { passive: true });
        window.addEventListener('pointerup', onUp, { passive: true });
        document.addEventListener('mouseleave', onLeave);
        return () => {
            root.classList.remove('duck-cursor');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointerup', onUp);
            document.removeEventListener('mouseleave', onLeave);
            window.clearTimeout(stopTimer);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div
            ref={wrap}
            aria-hidden="true"
            className="duck-cursor-wrap"
            style={{ width: SIZE, height: SIZE, opacity: 0, transform: 'translate3d(-100px,-100px,0)' }}
        >
            <div ref={duck} className="duck-cursor-duck" data-face="right" data-hover="false" data-moving="false" data-press="false">
                <div className="duck-cursor-scale">
                <svg viewBox="0 0 30 30" width={SIZE} height={SIZE}>
                    <g className="duck-waddle">
                    {/* tail */}
                    <path d="M3.2 15.5 L0.6 11.8 L5.4 13.2 Z" fill="#F2B705" />
                    {/* body */}
                    <ellipse cx="12" cy="19" rx="9.5" ry="6.8" fill="#FFD43B" stroke="#1f1a0a" strokeOpacity="0.55" strokeWidth="0.8" />
                    {/* wing */}
                    <path d="M6.5 18.2 q4.6 -3.8 9.2 0.6 q-4.6 3.6 -9.2 -0.6 z" fill="#F2B705" />
                    {/* head */}
                    <circle cx="20" cy="11" r="5.4" fill="#FFD43B" stroke="#1f1a0a" strokeOpacity="0.55" strokeWidth="0.8" />
                    {/* eye */}
                    <circle cx="21.6" cy="9.6" r="1.15" fill="#111" />
                    <circle cx="22" cy="9.2" r="0.38" fill="#fff" />
                    {/* beak: tip at (29,13) = the hotspot */}
                    <path d="M24.6 11.2 L29 13 L24.4 14.6 Z" fill="#FF8A00" stroke="#1f1a0a" strokeOpacity="0.5" strokeWidth="0.5" />
                    </g>
                </svg>
                </div>
            </div>
        </div>
    );
};
