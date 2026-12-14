import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, Download, Github, Hash, Linkedin, Mail, Moon, Phone, Search, Sun } from 'lucide-react';
import { toggleTheme, useTheme } from '../lib/theme';
import { CV_URL, EMAIL, GITHUB, LINKEDIN, PHONE_TEL, sections } from '../lib/profile';

type Item = { id: string; label: string; group: string; icon: ReactNode; run: () => void; hint?: string };

/** Raycast-style ⌘K menu: jump to a section or run a quick action, fully keyboard driven. */
export const CommandPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => (
    <AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>
);

/* Mounted fresh on every open, so the search and selection always start empty. */
const Panel = ({ onClose }: { onClose: () => void }) => {
    const [q, setQ] = useState('');
    const [sel, setSel] = useState(0);
    const [toast, setToast] = useState('');
    const input = useRef<HTMLInputElement>(null);
    const theme = useTheme();

    const items: Item[] = useMemo(() => {
        const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        const open = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');
        return [
            ...sections.map(s => ({ id: s.id, label: s.label, group: 'Go to', icon: <Hash size={16} />, run: go(s.id) })),
            {
                id: 'theme', label: theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode', group: 'Actions',
                icon: theme === 'light' ? <Moon size={16} /> : <Sun size={16} />, run: toggleTheme,
            },
            { id: 'cv', label: 'Download CV', group: 'Actions', icon: <Download size={16} />, run: open(CV_URL) },
            {
                id: 'copy', label: 'Copy email address', group: 'Actions', icon: <Copy size={16} />, hint: EMAIL,
                run: () => { navigator.clipboard?.writeText(EMAIL).then(() => setToast('Email copied'), () => setToast(EMAIL)); },
            },
            { id: 'mail', label: 'Send an email', group: 'Actions', icon: <Mail size={16} />, run: () => { window.location.href = `mailto:${EMAIL}`; } },
            { id: 'call', label: 'Call', group: 'Actions', icon: <Phone size={16} />, run: () => { window.location.href = PHONE_TEL; } },
            { id: 'gh', label: 'GitHub', group: 'Links', icon: <Github size={16} />, run: open(GITHUB) },
            { id: 'li', label: 'LinkedIn', group: 'Links', icon: <Linkedin size={16} />, run: open(LINKEDIN) },
        ];
    }, [theme]);

    const list = items.filter(i => (i.label + ' ' + i.group).toLowerCase().includes(q.trim().toLowerCase()));

    useEffect(() => {
        const t = window.setTimeout(() => input.current?.focus(), 10);
        return () => window.clearTimeout(t);
    }, []);

    useEffect(() => {
        if (!toast) return;
        const t = window.setTimeout(() => { setToast(''); onClose(); }, 900);
        return () => window.clearTimeout(t);
    }, [toast, onClose]);

    const runItem = (i: Item | undefined) => {
        if (!i) return;
        i.run();
        if (i.id !== 'copy') onClose();
    };

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, list.length - 1)); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
        else if (e.key === 'Enter') { e.preventDefault(); runItem(list[sel]); }
        else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    };

    let lastGroup = '';
    return (
                <motion.div
                    className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 px-4 pt-[14vh]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Command menu"
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-2xl"
                        onKeyDown={onKey}
                    >
                        <div className="flex items-center gap-3 border-b border-white/10 px-4">
                            <Search size={18} className="text-gray-500" />
                            <input
                                ref={input}
                                value={q}
                                onChange={e => { setQ(e.target.value); setSel(0); }}
                                placeholder="Type a command or search…"
                                className="w-full bg-transparent py-4 text-[15px] text-white placeholder:text-gray-500 outline-none"
                                aria-label="Search commands"
                                aria-activedescendant={list[sel] ? `cmd-${list[sel].id}` : undefined}
                            />
                            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-gray-500">ESC</kbd>
                        </div>
                        <ul role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                            {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-gray-500">No results</li>}
                            {list.map((i, idx) => {
                                const header = i.group !== lastGroup ? i.group : '';
                                lastGroup = i.group;
                                return (
                                    <li key={i.id}>
                                        {header && <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">{header}</p>}
                                        <button
                                            id={`cmd-${i.id}`}
                                            role="option"
                                            aria-selected={idx === sel}
                                            onMouseMove={() => setSel(idx)}
                                            onClick={() => runItem(i)}
                                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${idx === sel ? 'bg-white/10 text-white' : 'text-gray-300'}`}
                                        >
                                            <span className="text-gray-400">{i.icon}</span>
                                            <span className="flex-1">{i.id === 'copy' && toast ? toast : i.label}</span>
                                            {i.hint && <span className="text-xs text-gray-500">{i.hint}</span>}
                                            {idx === sel && <ArrowRight size={14} className="text-gray-400" />}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-gray-500">
                            <span>↑↓ to move · ↵ to select</span>
                            <span>Samuel Soita</span>
                        </div>
                    </motion.div>
                </motion.div>
    );
};
