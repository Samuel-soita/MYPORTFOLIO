import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Check, Coffee, Copy, FileText, Github, Linkedin, Mail, Phone, Star } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_TEL } from '../lib/profile';

const actions = [
    { label: 'Hire me', desc: 'Full stack software engineer roles', icon: <Briefcase size={18} />, href: `mailto:${EMAIL}?subject=Hire%20Me%20-%20Full%20Stack%20Software%20Engineer` },
    { label: 'Get a quote', desc: 'Frontend, backend or full stack builds', icon: <FileText size={18} />, href: `mailto:${EMAIL}?subject=Project%20Quote%20Request` },
    { label: 'Give feedback', desc: 'Help me improve this portfolio', icon: <Star size={18} />, href: `mailto:${EMAIL}?subject=Portfolio%20Feedback` },
    { label: 'Buy me a coffee', desc: 'Support my work', icon: <Coffee size={18} />, href: 'https://buymeacoffee.com/samuelsoita' },
];

export const Contact = () => {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch { /* clipboard blocked: the mailto link still works */ }
    };

    return (
        <section id="contact" className="cv-section">
            <SectionHeading index="06" title="Contact" />
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="spot relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface/90 bg-gradient-to-br from-holographic-cyan/[0.08] via-transparent to-holographic-purple/[0.1] p-7 md:p-14"
            >
                <h3 className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] text-white">Let's build something <span className="bg-gradient-to-r from-holographic-cyan to-holographic-purple bg-clip-text text-transparent">great</span>.</h3>
                <p className="mt-5 max-w-xl text-lg text-gray-400">
                    Open to junior and mid-level full stack roles, full-time or contract, in Nairobi or remote worldwide.
                    I usually reply within a day.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full bg-holographic-cyan px-6 py-3 font-semibold text-black hover:bg-cyan-300 transition-colors">
                        <Mail size={18} /> {EMAIL}
                    </a>
                    <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-gray-300 hover:border-white/40 hover:text-white transition-colors">
                        {copied ? <><Check size={16} className="text-emerald-400" /> Copied</> : <><Copy size={16} /> Copy email</>}
                    </button>
                    <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-gray-300 hover:border-white/40 hover:text-white transition-colors">
                        <Phone size={16} /> {PHONE}
                    </a>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                    {actions.map(a => (
                        <a
                            key={a.label}
                            href={a.href}
                            target={a.href.startsWith('http') ? '_blank' : undefined}
                            rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="spot relative overflow-hidden group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 hover:border-holographic-cyan/40 hover:bg-white/[0.04] transition-colors"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-holographic-cyan">{a.icon}</span>
                            <span className="min-w-0 flex-1">
                                <span className="block font-semibold text-white">{a.label}</span>
                                <span className="block text-sm text-gray-500">{a.desc}</span>
                            </span>
                            <ArrowUpRight size={16} className="text-gray-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                        </a>
                    ))}
                </div>

                <div className="mt-8 flex items-center gap-5 text-sm">
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-white"><Linkedin size={16} /> LinkedIn</a>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-white"><Github size={16} /> GitHub</a>
                </div>
            </motion.div>
        </section>
    );
};
