import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronDown, GraduationCap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { certificates, simulations } from '../data/credentials';

const education = [
    {
        institution: 'Moringa School',
        place: 'Nairobi, Kenya',
        degree: 'Software Engineering: Full Stack Development',
        period: 'May 2025 – Nov 2025',
        focus: ['Full stack web development (HTML/CSS, JavaScript, React)', 'Python / Flask', 'System design', 'Database management'],
    },
    {
        institution: 'University of Nairobi',
        place: 'Nairobi, Kenya',
        degree: 'BSc. Microprocessor and Instrumentation Technology',
        period: 'Sep 2019 – Jun 2023',
        focus: [
            'Data Structures and Algorithms', 'Database Systems', 'Distributed Systems', 'Operating Systems', 'Computer Security',
            'Embedded Systems', 'Programming (C++)', 'Mobile Communication', 'Control Systems', 'Signal Recovery and Processing',
            'Microwaves Theory and Devices', 'Antenna Theory & Radiowave Propagation', 'Mathematical Physics', 'Statistical Physics',
            'Electricity and Magnetism I & II', 'Physical Optics', 'Physics of Materials', 'Nuclear Physics', 'Atomic Physics', 'Computing',
        ],
    },
];

const SHOWN = 6;

const EduRow = ({ edu }: { edu: (typeof education)[number] }) => {
    const [all, setAll] = useState(false);
    const list = all ? edu.focus : edu.focus.slice(0, SHOWN);
    return (
        <motion.li initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="spot relative overflow-hidden rounded-3xl border border-white/10 bg-surface/90 p-6">
            <div className="grid sm:grid-cols-[140px_1fr] gap-2 sm:gap-5">
                <p className="font-mono text-xs text-gray-500 pt-1">{edu.period}</p>
                <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                        <GraduationCap size={18} className="text-holographic-cyan" /> {edu.degree}
                    </h3>
                    <p className="text-sm text-gray-400">{edu.institution} · {edu.place}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {list.map(f => <span key={f} className="chip">{f}</span>)}
                        {edu.focus.length > SHOWN && (
                            <button onClick={() => setAll(a => !a)} className="inline-flex items-center gap-1 px-2 text-xs font-medium text-gray-400 hover:text-white" aria-expanded={all}>
                                {all ? 'Show less' : `+${edu.focus.length - SHOWN} more`}
                                <ChevronDown size={13} className={all ? 'rotate-180' : ''} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </motion.li>
    );
};

const CertList = ({ title, items }: { title: string; items: { name: string; issuer: string; date: string }[] }) => (
    <div>
        <h3 className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">
            <Award size={14} /> {title}
        </h3>
        <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-3xl border border-white/10 bg-surface/90">
            {items.map(c => (
                <li key={c.name + c.issuer} className="flex items-baseline justify-between gap-4 px-4 py-3 hover:bg-white/[0.03] transition-colors">
                    <span className="text-sm text-gray-200">
                        {c.name} <span className="text-gray-500">· {c.issuer}</span>
                    </span>
                    {c.date && <span className="shrink-0 font-mono text-xs text-gray-500">{c.date}</span>}
                </li>
            ))}
        </ul>
    </div>
);

export const Education = () => (
    <section id="education" className="cv-section">
        <SectionHeading index="05" title="Education & Certifications" />
        <ul className="space-y-4">
            {education.map(e => <EduRow key={e.institution} edu={e} />)}
        </ul>
        <div className="mt-10 grid gap-8 xl:grid-cols-2">
            <CertList title="Certificates" items={certificates} />
            <CertList title="Job simulations · Forage" items={simulations} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">Interests</span>
            {['AI & Automation', 'Cybersecurity', 'Embedded Systems', 'Piano'].map(i => (
                <span key={i} className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">{i}</span>
            ))}
        </div>
    </section>
);
