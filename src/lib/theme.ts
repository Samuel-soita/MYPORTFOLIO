import { useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';
const KEY = 'theme';

const current = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark');

const apply = (t: Theme) => {
    const root = document.documentElement;
    // brief cross-fade of colours, not of layout
    root.classList.add('theme-anim');
    root.classList.toggle('light', t === 'light');
    root.style.colorScheme = t;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f6f7fb' : '#0a0a0c');
    window.setTimeout(() => root.classList.remove('theme-anim'), 350);
};

export const setTheme = (t: Theme) => {
    try { localStorage.setItem(KEY, t); } catch { /* private mode: still switch for this visit */ }
    apply(t);
};

export const toggleTheme = () => setTheme(current() === 'light' ? 'dark' : 'light');

// Follow the system setting until the visitor picks a theme themselves.
if (typeof window !== 'undefined') {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
        let chosen: string | null = null;
        try { chosen = localStorage.getItem(KEY); } catch { /* ignore */ }
        if (!chosen) apply(e.matches ? 'light' : 'dark');
    });
}

const subscribe = (cb: () => void) => {
    const mo = new MutationObserver(cb);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
};

/** The active theme, re-rendering whenever it changes (from any toggle). */
export const useTheme = (): Theme => useSyncExternalStore(subscribe, current, () => 'dark');
