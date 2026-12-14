import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { projects, type Project } from '../data/projects';

const ProjectCard = ({ project, idx }: { project: Project; idx: number }) => {
    const [open, setOpen] = useState(false);
    const href = project.live || project.github;
    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className={`spot group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface/90 transition-colors hover:border-white/20`}
        >
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="relative block aspect-[16/9] overflow-hidden">
                <img src={project.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-95" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 p-2 text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight size={16} />
                </span>
            </a>

            <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    <span className="rounded-md bg-white/5 p-1">{project.icon}</span> {project.category}
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{project.solution}</p>
                <p className="mt-4 rounded-2xl border border-holographic-cyan/15 bg-holographic-cyan/[0.06] p-4 text-sm leading-relaxed text-gray-200">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-holographic-cyan">Impact</span>
                    {project.impact}
                </p>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">The problem</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{project.problem}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map(t => <span key={t} className="chip">{t}</span>)}
                </div>

                <div className="mt-auto flex items-center gap-5 pt-6 text-sm">
                    <button onClick={() => setOpen(o => !o)} aria-expanded={open} className="inline-flex items-center gap-1 font-medium text-gray-400 hover:text-white transition-colors">
                        {open ? 'Hide case study' : 'Read case study'} <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-holographic-cyan hover:text-cyan-300">
                            Live demo <ArrowUpRight size={14} />
                        </a>
                    )}
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-gray-400 hover:text-white">
                            <Github size={14} /> Code
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

export const Projects = () => (
    <section id="projects" className="cv-section">
        <SectionHeading index="03" title="Selected work" kicker="Production applications spanning frontend UIs, backend APIs and database-driven features." />
        <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => <ProjectCard key={p.title} project={p} idx={i} />)}
        </div>
        <a href="https://github.com/Samuel-soita" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-holographic-cyan transition-colors">
            More on GitHub <ArrowUpRight size={15} />
        </a>
    </section>
);
