import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import soitaPhoto from '../assets/soita.png';
import { CV_URL, currentRoles, stack } from '../lib/profile';

const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/** Full-viewport opening: big editorial type on the left, the photo in an orbit frame on the right. */
export const Hero = () => (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-10">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
            <div>
                <motion.div {...rise(0.05)} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    Available for new opportunities
                </motion.div>

                <motion.p {...rise(0.12)} className="mt-8 text-sm font-medium uppercase tracking-[0.3em] text-gray-400">
                    Samuel Soita · Full Stack Software Engineer
                </motion.p>

                <motion.h1 {...rise(0.2)} className="mt-4 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4rem] xl:text-[4.25rem] font-extrabold tracking-[-0.035em] text-white">
                    I build fast, secure{' '}
                    <span className="bg-gradient-to-r from-holographic-cyan via-sky-300 to-holographic-purple bg-clip-text text-transparent">web products</span>{' '}
                    end to end.
                </motion.h1>

                <motion.p {...rise(0.3)} className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-gray-400">
                    React and TypeScript interfaces, Node.js APIs and PostgreSQL data models, shipped to production
                    and used by real teams.
                </motion.p>

                <motion.div {...rise(0.38)} className="mt-9 flex flex-wrap items-center gap-3">
                    <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-holographic-cyan transition-colors">
                        View my work <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-semibold text-white hover:border-white/40 transition-colors">
                        <Download size={17} /> Download CV
                    </a>
                </motion.div>

                <motion.ul {...rise(0.46)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
                    {currentRoles.map(r => (
                        <li key={r.org}>
                            <span className="text-white">{r.role}</span> <span className="text-gray-500">@</span> {r.org}
                        </li>
                    ))}
                    <li className="flex items-center gap-1.5"><MapPin size={14} className="text-gray-500" /> Nairobi · Remote worldwide</li>
                </motion.ul>
            </div>

            {/* Photo in an orbit frame that echoes the galaxy rings */}
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto aspect-square w-[min(78vw,400px)]"
            >
                <div className="absolute inset-0 rounded-full border border-holographic-cyan/25 motion-safe:animate-[spin_40s_linear_infinite]">
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-holographic-cyan shadow-[0_0_16px_4px_rgba(0,243,255,0.6)]" />
                </div>
                <div className="absolute inset-[9%] rounded-full border border-dashed border-holographic-purple/30 motion-safe:animate-[spin_28s_linear_infinite_reverse]">
                    <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-holographic-purple shadow-[0_0_14px_4px_rgba(157,0,255,0.6)]" />
                </div>
                <div className="absolute inset-[18%] overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-white/10 to-white/0 shadow-[0_0_80px_-10px_rgba(0,243,255,0.35)]">
                    <img src={soitaPhoto} alt="Samuel Soita" className="h-full w-full object-cover object-top" />
                </div>
                <div className="absolute bottom-[8%] -left-2 sm:-left-6 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-wider text-gray-500">Stack</p>
                    <p className="text-sm font-semibold text-white">React · Node · Postgres</p>
                </div>
                <div className="absolute top-[10%] -right-2 sm:-right-4 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-wider text-gray-500">Shipping</p>
                    <p className="text-sm font-semibold text-white">PWAs · APIs · RBAC</p>
                </div>
            </motion.div>
        </div>

        {/* Stack marquee */}
        <div className="relative mt-16 overflow-hidden border-y border-white/5 bg-black/20 py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm font-medium text-gray-400">
                {[...stack, ...stack].map((s, i) => (
                    <span key={i} className="flex items-center gap-10">
                        {s}
                        <span className="h-1 w-1 rounded-full bg-holographic-cyan/50" aria-hidden="true" />
                    </span>
                ))}
            </div>
        </div>

        <a href="#about" className="mx-auto mt-8 flex flex-col items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors">
            Scroll
            <ArrowDown size={16} className="motion-safe:animate-bounce" />
        </a>
    </section>
);
