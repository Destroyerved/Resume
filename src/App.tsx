import { motion, useScroll, useSpring } from 'motion/react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Nav from './components/Nav';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#050505] text-white selection:bg-white/30 selection:text-white"
    >
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-black"
      >
        Skip to work
      </a>

      {/* Techy Grid Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid opacity-[0.2]"></div>
        <div className="absolute inset-x-0 top-0 h-[30vh] bg-gradient-to-b from-[#050505] to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-[#050505] to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-80"></div>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-white mix-blend-difference"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <Nav />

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
