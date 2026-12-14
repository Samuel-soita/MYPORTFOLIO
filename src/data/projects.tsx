import type { ReactNode } from 'react';
import { Shield, Database, Code2, Film } from 'lucide-react';

export interface Project {
    title: string;
    category: string;
    tech: string[];
    problem: string;
    solution: string;
    impact: string;
    icon: ReactNode;
    image: string;
    live?: string;
    github?: string;
}

export const projects: Project[] = [
    {
        title: 'PalaceApp',
        category: 'Enterprise Resource Management',
        tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis', 'Socket.io', 'PWA'],
        problem: 'Legacy HTTP polling bottlenecks and low-connectivity environments hindered complex enterprise resource management, causing data latency and high server loads.',
        solution: 'Architected an offline-first PWA with a custom IndexedDB background sync daemon, real-time WebSocket (Socket.io) event-driven architecture, and multi-tier RBAC.',
        impact: 'Successfully deployed into production and actively managing operations for 100+ enterprise users. Reduced API load by >80% and achieved instant global state sync.',
        icon: <Database className="h-4 w-4 text-holographic-purple" />,
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        live: 'https://palace-pwsetsxc6-samuels-projects-2d3d52d2.vercel.app/login'
    },
    {
        title: 'Project Tracker',
        category: 'Productivity & Management',
        tech: ['Node.js', 'Express', 'PostgreSQL', 'TypeScript', 'Prisma', 'Redux'],
        problem: 'Manual tracking of tasks and team performance caused coordination delays and a lack of real-time visibility into project progress.',
        solution: 'Engineered a full-stack TypeScript ecosystem featuring role-based access control, real-time CRUD APIs, and automated progress reporting.',
        impact: 'Streamlined team collaboration, reduced reporting overhead, and provided admins with actionable productivity insights.',
        icon: <Code2 className="h-4 w-4 text-holographic-cyan" />,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        live: 'https://project-company-tracker-frontend.vercel.app/'
    },
    {
        title: 'CineHub',
        category: 'Movie Aggregator Platform',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'TMDB API', 'node-cron'],
        problem: 'Movie discovery data was fragmented across TMDB, OMDb, and streaming providers, with no unified Netflix-style experience or automated catalog updates.',
        solution: 'Built a holographic movie aggregator with trending/popular/upcoming rows, genre browsing, 3D tilt cards, trailer playback, live search with TMDB fallback, localStorage watchlists, and 6-hour cron sync via Node.js, Express, and MongoDB.',
        impact: 'Delivers a single discovery hub with hero banners, movie detail pages, "Where to Watch" links, and hands-free catalog sync — without hosting or streaming content.',
        icon: <Film className="h-4 w-4 text-holographic-pink" />,
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
        live: 'https://movie-soko-pac39ekn8-samuels-projects-2d3d52d2.vercel.app/'
    },
    {
        title: 'Event Management System',
        category: 'System Administration',
        tech: ['Flask', 'React.js', 'MySQL', 'JWT Authentication'],
        problem: 'Coordinating multi-user event registrations and managing large datasets manually was prone to security risks and data integrity issues.',
        solution: 'Designed a secure registration platform with JWT-based authentication and a robust MySQL backend for high-concurrency data handling.',
        impact: 'Ensured 100% data integrity, provided real-time event analytics, and hardened the system against unauthorized access.',
        icon: <Shield className="h-4 w-4 text-holographic-cyan" />,
        image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80',
        live: 'https://event-management-system-rosy-delta.vercel.app/'
    }
];
