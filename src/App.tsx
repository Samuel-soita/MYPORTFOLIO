import { useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { GalaxyBackground } from './components/GalaxyBackground';
import { DuckCursor } from './components/DuckCursor';
import { CV_URL, GITHUB, LINKEDIN } from './lib/profile';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [palette, setPalette] = useState(false);
  const closePalette = useCallback(() => setPalette(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette(p => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-holographic-dark text-gray-300 antialiased selection:bg-holographic-cyan/30 selection:text-white overflow-x-clip">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <motion.div className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-holographic-cyan to-holographic-purple z-[60] origin-left" style={{ scaleX }} />

      <GalaxyBackground />
      <div className="pointer-events-none fixed inset-0 z-0 pointer-spotlight" aria-hidden="true" />
      <DuckCursor />

      <Navbar onOpenPalette={() => setPalette(true)} />
      <CommandPalette open={palette} onClose={closePalette} />

      <div className="relative z-10">
        <Hero />
        <main className="mx-auto max-w-6xl space-y-32 px-5 pb-16 pt-24 sm:px-8">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>

        <footer className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-white/5 px-5 py-10 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Samuel Soita · Built with React, TypeScript & a duck.</p>
          <div className="flex gap-5">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">CV</a>
            <button onClick={() => setPalette(true)} className="hover:text-white">⌘K</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
