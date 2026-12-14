import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Clock, Download, Github, Layers, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { CV_URL, GITHUB, currentRoles } from '../lib/profile';
import { projects } from '../data/projects';
import { certificates, simulations } from '../data/credentials';

const nairobiTime = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' }).format(new Date());

const Tile = ({ className = '', children, delay = 0 }: { className?: string; children: ReactNode; delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay }}
        className={`spot relative overflow-hidden rounded-3xl border border-white/10 bg-surface/90 p-6 ${className}`}
    >
        {children}
    </motion.div>
);

const Label = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">{icon}{children}</p>
);

export const About = () => {
    const [time, setTime] = useState(nairobiTime);
    useEffect(() => {
        const id = window.setInterval(() => setTime(nairobiTime()), 20_000);
        return () => window.clearInterval(id);
    }, []);

    const stats = [
        { n: projects.filter(p => p.live).length, label: 'Live products' },
        { n: currentRoles.length, label: 'Current roles' },
        { n: certificates.length, label: 'Certificates' },
        { n: simulations.length, label: 'Job simulations' },
    ];

    return (
        <section id="about" className="cv-section">
            <SectionHeading index="01" title="At a glance" kicker="Who I am, what I'm doing now, and how I work." />
            <div className="grid gap-4 md:grid-cols-6">
                <Tile className="md:col-span-4 md:row-span-2">
                    <Label icon={<Layers size={13} />}>About me</Label>
                    <div className="mt-4 space-y-4 text-[15px] md:text-base leading-relaxed text-gray-300">
                        <p>
                            I'm a <span className="font-semibold text-white">full stack software engineer</span> who builds and ships
                            production web applications: responsive React and TypeScript interfaces, REST APIs on Node.js and Express,
                            and PostgreSQL and MongoDB data models behind them.
                        </p>
                        <p>
                            I work end to end, from UI components and state management to authentication, role-based access control and
                            database design. I've shipped offline-first PWAs and real-time systems used by enterprise teams.
                        </p>
                        <p className="text-gray-400">
                            A background in <span className="text-white">IT systems, networking and cybersecurity</span> shapes how I build:
                            secure by default, and reliable in production.
                        </p>
                    </div>
                </Tile>

                <Tile className="md:col-span-2" delay={0.05}>
                    <Label icon={<Clock size={13} />}>Local time · Nairobi</Label>
                    <p className="mt-3 font-mono text-4xl font-semibold tracking-tight text-white tabular-nums">{time}</p>
                    <p className="mt-1 text-sm text-gray-400">UTC+3 · open to remote worldwide</p>
                </Tile>

                <Tile className="md:col-span-2" delay={0.1}>
                    <Label icon={<Briefcase size={13} />}>Now</Label>
                    <ul className="mt-3 space-y-3">
                        {currentRoles.map(r => (
                            <li key={r.org}>
                                <p className="font-semibold text-white">{r.role}</p>
                                <p className="text-sm text-gray-400">{r.org} · {r.type}</p>
                            </li>
                        ))}
                    </ul>
                </Tile>

                <Tile className="md:col-span-3" delay={0.05}>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {stats.map(s => (
                            <div key={s.label}>
                                <p className="text-4xl font-bold tracking-tight text-white tabular-nums">{s.n}</p>
                                <p className="mt-1 text-xs text-gray-500">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </Tile>

                <Tile className="md:col-span-3" delay={0.1}>
                    <Label icon={<ShieldCheck size={13} />}>How I work</Label>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-300">
                        {['Secure by default', 'Typed end to end', 'Tested before shipped', 'Offline-first when it matters'].map(x => (
                            <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-holographic-cyan" />{x}</li>
                        ))}
                    </ul>
                </Tile>

                <Tile className="md:col-span-3 group" delay={0.05}>
                    <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-between gap-4">
                        <span>
                            <Label icon={<Download size={13} />}>Résumé</Label>
                            <span className="mt-2 block text-xl font-semibold text-white">Download my CV</span>
                        </span>
                        <ArrowUpRight className="text-gray-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                    </a>
                </Tile>
                <Tile className="md:col-span-3 group" delay={0.1}>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-between gap-4">
                        <span>
                            <Label icon={<Github size={13} />}>Code</Label>
                            <span className="mt-2 block text-xl font-semibold text-white">See my GitHub</span>
                        </span>
                        <ArrowUpRight className="text-gray-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                    </a>
                </Tile>
            </div>
        </section>
    );
};
