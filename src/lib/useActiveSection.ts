import { useEffect, useState } from 'react';
import { sections } from './profile';

/** The section currently in the reading zone, for the menu's active state. */
export const useActiveSection = () => {
    const [active, setActive] = useState('');
    useEffect(() => {
        const els = sections.map(s => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
        const io = new IntersectionObserver(
            entries => {
                const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        els.forEach(el => io.observe(el));
        const onTop = () => { if (window.scrollY < 200) setActive(''); };
        window.addEventListener('scroll', onTop, { passive: true });
        return () => { io.disconnect(); window.removeEventListener('scroll', onTop); };
    }, []);
    return active;
};
