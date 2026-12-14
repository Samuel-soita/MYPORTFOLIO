import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

const skillGroups = [
    {
        title: 'Frontend',
        skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap', 'PWA / offline-first'],
    },
    {
        title: 'Backend',
        skills: ['Node.js / Express', 'REST API development', 'Third-party API integration', 'Python', 'Java / Spring Boot', 'C# / .NET', 'JSON / HTTP', 'Socket.io'],
    },
    {
        title: 'Data',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'Redis'],
    },
    {
        title: 'Testing & Quality',
        skills: ['Jest', 'Cypress', 'JUnit', 'xUnit', 'Postman / API testing', 'TDD', 'CI/CD'],
    },
    {
        title: 'DevOps & Tooling',
        skills: ['Git / GitHub', 'Docker', 'MCP servers', 'Linux / shell scripting', 'Cron jobs (node-cron)', 'AWS cloud security', 'HPE GreenLake'],
    },
    {
        title: 'Security & Networking',
        skills: ['TCP/IP & OSI model', 'Information security', 'Security analysis', 'Risk assessment', 'OSINT', 'Firewalls / VPNs / IDS', 'Wireshark / tcpdump', 'Splunk / SIEM', 'Incident response', 'Malware analysis'],
    },
];

export const Skills = () => (
    <section id="skills" className="cv-section">
        <SectionHeading index="04" title="Skills" kicker="The tools I use to build frontend interfaces, backend services and production deployments." />
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
                <motion.div
                    key={g.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="spot relative overflow-hidden rounded-3xl border border-white/10 bg-surface/90 p-6"
                >
                    <dt className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">
                        {g.title} <span className="font-mono text-gray-600">{String(g.skills.length).padStart(2, '0')}</span>
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                        {g.skills.map(s => (
                            <span key={s} className="chip transition-colors hover:bg-holographic-cyan/15 hover:text-white">{s}</span>
                        ))}
                    </dd>
                </motion.div>
            ))}
        </dl>
    </section>
);
