import { motion, useScroll, useSpring } from 'motion/react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-white/30 selection:text-white relative">
      {/* Techy Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-[0.2]"></div>
        <div className="absolute inset-x-0 top-0 h-[30vh] bg-gradient-to-b from-[#050505] to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-[#050505] to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-80"></div>
      </div>
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 mix-blend-difference"
        style={{ scaleX }}
      />
      
      {/* Navigation Layer */}
      <nav className="fixed top-0 left-0 right-0 p-6 lg:p-12 z-40 flex justify-between items-center mix-blend-difference" role="navigation" aria-label="Main navigation">
        <div className="text-xs font-bold tracking-[0.3em] uppercase">Ved Sharma — B.Tech '28</div>
        <div className="hidden md:flex space-x-8 text-[10px] tracking-widest uppercase text-white/50">
          <a href="#about" className="hover:text-white transition-colors" aria-label="About section">About</a>
          <a href="#skills" className="hover:text-white transition-colors" aria-label="Skills section">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors" aria-label="Projects section">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors" aria-label="Contact section">Contact</a>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
