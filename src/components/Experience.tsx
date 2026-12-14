import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Briefcase, Calendar, ChevronDown, FlaskConical, MapPin, Sparkles } from 'lucide-react';

const experiences = [
    {
        title: 'Software Engineer & Developer',
        company: 'M wang Group',
        period: 'Nov 2026 – Present',
        location: 'Nairobi County, Kenya · On-site (Full-Time)',
        description: [
            'Design, build, and maintain software systems supporting M wang Group\'s business operations.',
            'Apply software design and engineering practices to deliver reliable, maintainable features.'
        ],
        tags: ['Engineering', 'Software Design']
    },
    {
        title: 'Brand Ambassador',
        company: 'Cyber',
        period: 'Nov 2026 – Present',
        location: 'Part-Time',
        description: [
            'Represent and promote the Cyber app, growing awareness and engagement within the community.'
        ],
        tags: ['Brand Ambassador', 'Community', 'Marketing']
    },
    {
        title: 'Software Engineer (Full Stack)',
        company: 'RemoteXcelsz, UK',
        period: 'Nov 2025 – Present',
        location: 'Remote',
        description: [
            'Build and maintain backend services with Node.js and Express for production web applications.',
            'Develop and optimize RESTful APIs consumed by frontend teams and third-party integrations.',
            'Collaborate across frontend and backend to deliver end-to-end features in Agile sprints.',
            'Participate in code reviews, debugging, and performance tuning across the full stack.'
        ],
        tags: ['Node.js', 'Express', 'REST APIs', 'Full Stack']
    },
    {
        title: 'Frontend Software Engineer',
        company: 'ElCode, UK',
        period: 'Nov 2025 – Feb 2026',
        location: 'Remote (Part-Time)',
        description: [
            'Built responsive frontend applications with React and modern JavaScript.',
            'Integrated UI components with secure backend APIs for reliable data flow.',
            'Partnered with backend engineers to improve API contracts and application performance.',
            'Tested and debugged frontend features to maintain production quality.'
        ],
        tags: ['React', 'TypeScript', 'Frontend', 'API Integration']
    },
    {
        title: 'Software Engineer (Full Stack) · Freelance',
        company: 'Nairobi, Kenya',
        period: 'Jan 2025 – Present',
        location: 'Remote',
        description: [
            'Deliver full-stack web applications with React frontends and Node.js/Express backends.',
            'Design PostgreSQL and MongoDB schemas with optimized queries for scalable data access.',
            'Implement authentication, authorization, and role-based access control in production apps.',
            'Containerized MCP server deployments with Docker for reproducible AI tool integrations.',
            'Ship end-to-end solutions from UI design through API development and database integration.'
        ],
        tags: ['React', 'Node.js', 'PostgreSQL', 'Docker']
    },
    {
        title: 'Venture Capital Job Simulation',
        company: 'H2 Ventures · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed H2 Ventures\' Venture Capital job simulation focused on evaluating startups and investment opportunities.',
            'Applied comparable analysis, opportunity assessment, and success factors analysis to assess early-stage companies.',
            'Practiced startup financial modeling and venture capital financial modelling to support investment decisions.',
            'Strengthened skills in growth marketing, investment management, and startup evaluation.'
        ],
        tags: ['Venture Capital', 'Startup Evaluation', 'Financial Modeling', 'Comparable Analysis', 'Opportunity Assessment']
    },
    {
        title: 'Front-End Software Engineering Job Simulation',
        company: 'Skyscanner · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed a job simulation building a web application using React as a front-end engineer at Skyscanner.',
            'Developed a page for picking a travel date using Skyscanner\'s open-source Backpack React library.',
            'Customised the application and ran automated tests to ensure it rendered properly.'
        ],
        tags: ['React', 'JavaScript', 'Backpack', 'Front-End', 'Automated Testing']
    },
    {
        title: 'Software Development Job Simulation',
        company: 'Datacom · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed a simulation focused on how the software development team at Datacom approaches their work.',
            'Reviewed a web application and planned for future improvements.',
            'Identified the root cause of bugs and implemented a fix to improve the application.'
        ],
        tags: ['Software Development', 'Root Cause Analysis', 'Critical Thinking', 'Software Evaluation']
    },
    {
        title: 'Software Engineering Job Simulation',
        company: 'Skyscanner · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed a job simulation involving building a basic web app for Skyscanner\'s engineering team.',
            'Created a Dropwizard microservice to assist users in finding car rentals and hotels.',
            'Developed an Android application to display a user\'s flight itinerary using Backpack.'
        ],
        tags: ['Java', 'Dropwizard', 'Microservices', 'Android', 'Kotlin', 'Backpack', 'React']
    },
    {
        title: 'Technology Software Development Job Simulation',
        company: 'Citi · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed a job simulation involving hypothetical tasks to improve Citi\'s loan management system and stock market risk reporting.',
            'Created a state diagram of the loan management process using the Unified Modeling Language (UML).',
            'Researched potential machine learning systems to assess credit risk and provided recommendations for next steps.',
            'Used Java to build an internal tool visualizing stock market risk in real time.'
        ],
        tags: ['Java', 'UML', 'System Design', 'Machine Learning', 'Data Visualization', 'Risk Assessment']
    },
    {
        title: 'Cybersecurity Job Simulation',
        company: 'Mastercard · Forage',
        period: 'September 2026',
        location: 'Remote',
        description: [
            'Completed a job simulation serving as an analyst on Mastercard\'s Security Awareness Team.',
            'Helped identify and report security threats such as phishing.',
            'Analyzed which areas of the business needed more robust security training and implemented training courses and procedures for those teams.'
        ],
        tags: ['Cybersecurity', 'Security Awareness', 'Phishing', 'Data Analysis', 'Security Training']
    },
    {
        title: 'Cyber Security Operations Job Simulation',
        company: 'Datacom · Forage',
        period: 'August 2026',
        location: 'Remote',
        description: [
            'Completed a simulation focused on how Datacom\'s cybersecurity team helps protect its clients.',
            'Investigated a cyberattack and produced a comprehensive report documenting findings and outlining key recommendations to improve a client\'s cybersecurity posture.',
            'Conducted a comprehensive risk assessment to identify vulnerabilities and prioritize remediation strategies.',
            'Applied analytical skills, OSINT research, and security analysis to deliver actionable risk management recommendations.'
        ],
        tags: ['Risk Assessment', 'Security Analysis', 'OSINT', 'Incident Response', 'Risk Management']
    },
    {
        title: 'Advanced Software Engineering Job Simulation',
        company: 'Walmart USA · Forage',
        period: 'August 2026',
        location: 'Remote',
        description: [
            'Completed the Advanced Software Engineering Job Simulation solving difficult technical projects for a variety of teams at Walmart.',
            'Developed a novel version of a heap data structure in Java for Walmart\'s shipping department, showcasing strong problem-solving and algorithmic skills.',
            'Designed a UML class diagram for a data processor, considering different operating modes and database connections.',
            'Created an entity relationship diagram to design a new database accounting for all requirements provided by Walmart\'s pet department.'
        ],
        tags: ['Java', 'Data Structures', 'UML', 'Database Design', 'SQL', 'Software Architecture']
    },
    {
        title: 'Software Engineering Job Simulation',
        company: 'Commonwealth Bank · Forage',
        period: 'August 2026',
        location: 'Remote',
        description: [
            'Completed a job simulation focused on backend and frontend development for Commonwealth Bank\'s Software Engineering team.',
            'Extended the backend using C# to enable icons, gaining proficiency in .NET, MongoDB, Postman, and Git.',
            'Modified an existing React/Redux frontend to enable icons, expanding expertise in React, Redux, TypeScript, NPM, and Git.',
            'Strengthened coding skills with C#, xUnit, and .NET unit testing, ensuring comprehensive code coverage and support for icons.',
            'Improved Git and GitHub skills, emphasizing effective communication through the submission of changes for team review.'
        ],
        tags: ['C#', '.NET', 'MongoDB', 'React', 'Redux', 'TypeScript', 'xUnit', 'Postman']
    },
    {
        title: 'Software Engineering Job Simulation',
        company: 'Hewlett Packard Enterprise (HPE) · Forage',
        period: 'August 2026',
        location: 'Remote',
        description: [
            'Wrote a proposal for a RESTful web service to manage a list of employees.',
            'Built a web server application in Java Spring Boot that can accept and respond to HTTP requests as well as support uploading JSON data.',
            'Developed and ran a set of unit tests to assess my Java Spring Boot application\'s performance.'
        ],
        tags: ['Java', 'Spring Boot', 'REST API', 'API Development', 'JSON', 'HTTP', 'Unit Testing', 'Test Frameworks', 'HPE GreenLake']
    },
    {
        title: 'IT Intern',
        company: 'County Government of Bungoma',
        period: 'Jun 2022 – Sep 2022',
        location: 'Bungoma, Kenya',
        description: [
            'Orchestrated the successful installation of WiFi networks, significantly improving communication efficiency within government offices.',
            'Managed a team to update Windows operating systems from 7 to 10, ensuring compliance with modern software standards.',
            'Collaborated with IT technicians to diagnose and resolve complex network issues promptly, reducing downtime.',
            'Identified and implemented preventive measures to mitigate potential network vulnerabilities, enhancing system security.'
        ],
        tags: ['Network Optimization', 'OS Migration', 'System Security', 'Troubleshooting']
    }
];

type Filter = 'all' | 'roles' | 'simulations';

const isSimulation = (exp: (typeof experiences)[number]) => exp.company.includes('Forage');
const isCurrent = (exp: (typeof experiences)[number]) => exp.period.includes('Present');

const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'roles', label: 'Roles' },
    { key: 'simulations', label: 'Job Simulations' },
];

export const Experience = () => {
    const [filter, setFilter] = useState<Filter>('all');
    const [activeTag, setActiveTag] = useState<string | null>(null);
    const [open, setOpen] = useState<string | null>(experiences[0].title + experiences[0].company);

    const counts = {
        all: experiences.length,
        roles: experiences.filter(e => !isSimulation(e)).length,
        simulations: experiences.filter(isSimulation).length,
    };

    const visible = experiences.filter(e => {
        if (filter === 'roles' && isSimulation(e)) return false;
        if (filter === 'simulations' && !isSimulation(e)) return false;
        if (activeTag && !e.tags.includes(activeTag)) return false;
        return true;
    });

    return (
        <section id="experience" className="cv-section">
            <div>
                <SectionHeading
                    index="02"
                    title="Experience"
                    kicker="Click a role to expand it, or click a skill to see everywhere I've used it."
                />

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Filter experience">
                    {filters.map(f => (
                        <button
                            key={f.key}
                            role="tab"
                            aria-selected={filter === f.key}
                            onClick={() => setFilter(f.key)}
                            className={`relative px-5 py-2 rounded-full text-xs uppercase tracking-widest font-bold transition-colors border ${
                                filter === f.key
                                    ? 'text-black border-transparent'
                                    : 'text-gray-300 border-white/10 hover:border-holographic-cyan/50 hover:text-white'
                            }`}
                        >
                            {filter === f.key && (
                                <motion.span
                                    layoutId="exp-filter-pill"
                                    className="absolute inset-0 rounded-full bg-holographic-cyan"
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                />
                            )}
                            <span className="relative">{f.label} <span className="opacity-60">({counts[f.key]})</span></span>
                        </button>
                    ))}
                </div>

                <AnimatePresence>
                    {activeTag && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="flex mb-6"
                        >
                            <button
                                onClick={() => setActiveTag(null)}
                                className="px-4 py-1.5 rounded-full bg-holographic-purple/20 border border-holographic-purple/40 text-xs text-white hover:bg-holographic-purple/30 transition-colors"
                            >
                                Showing <strong>{activeTag}</strong> · {visible.length} match{visible.length === 1 ? '' : 'es'} · clear ✕
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Timeline */}
                <div className="relative">
                    <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-holographic-cyan via-holographic-purple/60 to-transparent" />

                    <motion.ul layout className="space-y-4">
                        <AnimatePresence initial={false}>
                            {visible.map(exp => {
                                const id = exp.title + exp.company;
                                const expanded = open === id;
                                const sim = isSimulation(exp);
                                const current = isCurrent(exp);
                                return (
                                    <motion.li
                                        key={id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.25 }}
                                        className="relative pl-10 md:pl-12"
                                    >
                                        {/* Timeline node */}
                                        <span className={`absolute left-0 md:left-1 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${
                                            expanded ? 'border-holographic-cyan bg-holographic-cyan/20' : 'border-white/20 bg-holographic-dark'
                                        } transition-colors`}>
                                            {current && <span className="absolute inset-0 rounded-full bg-holographic-cyan/40 animate-ping" />}
                                            {sim
                                                ? <FlaskConical size={12} className="text-holographic-purple relative" />
                                                : <Briefcase size={12} className="text-holographic-cyan relative" />}
                                        </span>

                                        <div className={`spot relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                                            expanded
                                                ? 'border-holographic-cyan/50 bg-surface/85 shadow-[0_0_30px_rgba(0,243,255,0.12)]'
                                                : 'border-white/10 bg-surface/90 hover:border-holographic-cyan/30'
                                        }`}>
                                            <button
                                                onClick={() => setOpen(expanded ? null : id)}
                                                aria-expanded={expanded}
                                                className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4"
                                            >
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <h3 className="text-lg md:text-xl font-bold text-white">{exp.title}</h3>
                                                        {current && (
                                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-[10px] uppercase tracking-widest text-emerald-300 font-bold">
                                                                <Sparkles size={10} /> Current
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-holographic-cyan text-xs md:text-sm font-medium">
                                                        <span className="flex items-center"><Briefcase size={13} className="mr-1" /> {exp.company}</span>
                                                        <span className="flex items-center"><Calendar size={13} className="mr-1" /> {exp.period}</span>
                                                        <span className="flex items-center text-gray-400"><MapPin size={13} className="mr-1" /> {exp.location}</span>
                                                    </div>
                                                </div>
                                                <motion.span
                                                    animate={{ rotate: expanded ? 180 : 0 }}
                                                    className="shrink-0 mt-1 text-gray-400"
                                                >
                                                    <ChevronDown size={20} />
                                                </motion.span>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {expanded && (
                                                    <motion.div
                                                        key="body"
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                        className="overflow-hidden"
                                                    >
                                                        <ul className="px-5 md:px-6 space-y-2.5">
                                                            {exp.description.map((item, i) => (
                                                                <motion.li
                                                                    key={i}
                                                                    initial={{ opacity: 0, x: -8 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: 0.05 * i }}
                                                                    className="text-gray-300 text-sm leading-relaxed flex items-start"
                                                                >
                                                                    <span className="text-holographic-cyan mr-2">▹</span>
                                                                    {item}
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            <div className={`flex flex-wrap gap-2 px-5 md:px-6 pb-5 md:pb-6 ${expanded ? "pt-4" : "pt-0"}`}>
                                                {exp.tags.map(tag => (
                                                    <button
                                                        key={tag}
                                                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                                                        className={`px-3 py-1 rounded-full border text-[10px] uppercase tracking-widest font-bold transition-all hover:scale-105 ${
                                                            activeTag === tag
                                                                ? 'bg-holographic-purple/30 border-holographic-purple text-white'
                                                                : 'bg-holographic-cyan/10 border-holographic-cyan/20 text-holographic-cyan hover:border-holographic-cyan/60'
                                                        }`}
                                                    >
                                                        {tag}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.li>
                                );
                            })}
                        </AnimatePresence>
                    </motion.ul>
                </div>
            </div>
        </section>
    );
};
