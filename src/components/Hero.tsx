import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

function Typewriter({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let index = 0;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length && interval) clearInterval(interval);
      }, 50);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay]);

  return <span className="typing-cursor">{displayed}</span>;
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-24 pt-28 lg:pt-32"
      aria-label="Introduction"
    >
      <motion.div
        style={{ y, opacity }}
        className="container relative z-10 mx-auto px-6 lg:px-12"
      >
        <div className="flex w-full flex-col items-center justify-between gap-12 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-4xl flex-1"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                <Typewriter text="Full-stack developer" delay={200} />
              </div>
            </div>

            <h1 className="mb-8 max-w-3xl text-balance text-[44px] font-light leading-[0.9] tracking-tighter sm:text-[64px] lg:text-[80px] xl:text-[88px]">
              From idea to <br className="hidden sm:block" />
              <span className="font-serif italic">production.</span>
            </h1>

            <p className="mb-10 max-w-md text-base font-light leading-relaxed text-white/60 sm:text-lg">
              I'm Ved Sharma, a computer engineering student who builds and ships
              full-stack, AI, and fintech systems — from a palm-vein payment platform
              to a CRM running in daily production.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="#projects"
                className="border-b border-white pb-1 text-[10px] uppercase tracking-widest text-white transition-colors hover:border-white/50 hover:text-white/70"
              >
                View Work
              </a>

              <div className="flex gap-4">
                <a
                  href="https://www.github.com/destroyerved"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/50 transition-colors hover:text-white"
                  aria-label="GitHub profile"
                >
                  <Github size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/vedsharma17"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/50 transition-colors hover:text-white"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={16} aria-hidden="true" />
                </a>
                <a
                  href="mailto:ved.anilsharma@gmail.com"
                  className="p-2 text-white/50 transition-colors hover:text-white"
                  aria-label="Email Ved Sharma"
                >
                  <Mail size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="glass-panel relative hidden w-[400px] shrink-0 rounded-xl p-8 lg:block xl:w-[440px]"
          >
            <div className="mb-6 flex space-x-2">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/50"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <div className="font-mono text-xs leading-loose text-white/60">
              <span className="text-blue-400">const</span>{' '}
              <span className="text-white/90">developer</span> = {'{'}
              <br />
              <span className="ml-4 text-white/70">name:</span>{' '}
              <span className="text-emerald-400/80">'Ved Sharma'</span>,
              <br />
              <span className="ml-4 text-white/70">role:</span>{' '}
              <span className="text-amber-400/80">'Full-stack developer'</span>,
              <br />
              <span className="ml-4 text-white/70">based:</span>{' '}
              <span className="text-cyan-400/80">'Ahmedabad, India'</span>,
              <br />
              <span className="ml-4 text-white/70">focus:</span> [
              <br />
              <span className="ml-8 text-indigo-400/80">'Web & AI'</span>,
              <br />
              <span className="ml-8 text-pink-400/80">'Fintech & payments'</span>,
              <br />
              <span className="ml-8 text-sky-400/80">'Developer tools'</span>
              <br />
              <span className="ml-4">]</span>,
              <br />
              <span className="ml-4 text-white/70">shipped:</span>{' '}
              <span className="text-orange-400/80">'20+ projects'</span>
              <br />
              {'};'}
              <br />
              <br />
              <Typewriter delay={1500} text="developer.initialize();" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/30"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} aria-hidden="true" />
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute right-1/4 top-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]"></div>
    </section>
  );
}
