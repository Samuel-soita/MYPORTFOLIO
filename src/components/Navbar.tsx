import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { toggleTheme, useTheme } from '../lib/theme';
import { CV_URL, EMAIL, sections } from '../lib/profile';
import { useActiveSection } from '../lib/useActiveSection';

/** Floating glass pill menu (Linear / Vercel style) with a sliding active indicator. */
export const Navbar = ({ onOpenPalette }: { onOpenPalette: () => void }) => {
    const active = useActiveSection();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const theme = useTheme();

    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 24);
        on();
        window.addEventListener('scroll', on, { passive: true });
        return () => window.removeEventListener('scroll', on);
    }, []);

    return (
        <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
            <motion.nav
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                aria-label="Main"
                className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-colors duration-300 ${
                    scrolled ? 'border-white/10 bg-black/55 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'border-transparent bg-transparent'
                }`}
            >
                <a href="#top" className="flex items-center gap-2.5 rounded-full pl-1 pr-3 py-1" aria-label="Samuel Soita, back to top">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-holographic-cyan to-holographic-purple text-xs font-black text-black">SS</span>
                    <span className="hidden sm:block text-sm font-semibold text-white">Samuel Soita</span>
                </a>

                <ul className="hidden md:flex items-center gap-1">
                    {sections.filter(s => s.id !== 'contact').map(s => (
                        <li key={s.id} className="relative">
                            {active === s.id && (
                                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                            )}
                            <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} className={`relative block rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === s.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        title={theme === 'light' ? 'Dark mode' : 'Light mode'}
                        className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/10 text-gray-300 hover:border-white/25 hover:text-white transition-colors"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={theme}
                                initial={{ y: 14, rotate: -90, opacity: 0 }}
                                animate={{ y: 0, rotate: 0, opacity: 1 }}
                                exit={{ y: -14, rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="flex"
                            >
                                {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                    <button
                        onClick={onOpenPalette}
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400 hover:border-white/25 hover:text-white transition-colors"
                        aria-label="Open command menu"
                    >
                        <Command size={13} /> K
                    </button>
                    <a href={`mailto:${EMAIL}?subject=Hire%20Me%20-%20Full%20Stack%20Software%20Engineer`} className="hidden sm:inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black hover:bg-holographic-cyan transition-colors">
                        Hire me
                    </a>
                    <button onClick={() => setOpen(o => !o)} className="md:hidden rounded-full p-2 text-gray-300" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        className="md:hidden absolute inset-x-4 top-[72px] rounded-3xl border border-white/10 bg-black/85 p-3 backdrop-blur-xl"
                    >
                        {sections.map(s => (
                            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base text-gray-200 hover:bg-white/5">
                                {s.label}
                            </a>
                        ))}
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-black">Download CV</a>
                            <button onClick={() => { setOpen(false); onOpenPalette(); }} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-gray-200">Quick actions</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
