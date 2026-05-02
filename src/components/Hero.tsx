import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

function Typewriter({ text, delay = 0 }: { text: string, delay?: number }) {
  const [displayed, setDisplayed] = useState('');
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let i = 0;
    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.substring(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);
  
  return <span className="typing-cursor">{displayed}</span>;
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex flex-col justify-center overflow-hidden" aria-label="Introduction">
      <motion.div 
        style={{ y, opacity }}
        className="container mx-auto px-6 lg:px-12 relative z-10"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl flex-1"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/40">
                <Typewriter text="Full Stack Developer" delay={200} />
              </div>
            </div>
          
          <h1 className="text-[48px] sm:text-[72px] lg:text-[88px] font-light leading-[0.85] tracking-tighter mb-8 max-w-3xl">
            Crafting <br className="hidden sm:block" />
            <span className="italic font-serif">Digital</span> <br className="hidden sm:block" />
            Interactions
          </h1>
          
          <p className="text-lg text-white/60 leading-relaxed font-light max-w-sm mb-10">
            Innovative Computer Engineering student blending web/AI solutions with gaming leadership. Focused on product development and community-driven technology.
          </p>

          <div className="flex items-center gap-6">
            <a href="#projects" className="text-[10px] uppercase tracking-widest text-white border-b border-white pb-1 hover:text-white/70 transition-colors">
              View Work
            </a>
            
            <div className="flex gap-4">
              <a href="https://www.github.com/destroyerved" target="_blank" rel="noreferrer" className="p-2 text-white/40 hover:text-white transition-colors">
                <Github size={16} />
              </a>
              <a href="https://www.linkedin.com/in/vedsharma17" target="_blank" rel="noreferrer" className="p-2 text-white/40 hover:text-white transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="mailto:ved.anilsharma@gmail.com" className="p-2 text-white/40 hover:text-white transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="hidden lg:block w-[450px] glass-panel p-8 rounded-xl relative"
          >
            <div className="flex space-x-2 mb-6">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <div className="font-mono text-xs text-white/50 leading-loose">
              <span className="text-blue-400">const</span> <span className="text-white/90">developer</span> = {'{'}
              <br />
              <span className="ml-4 text-white/70">name:</span> <span className="text-emerald-400/80">'Ved Sharma'</span>,
              <br />
              <span className="ml-4 text-white/70">role:</span> <span className="text-amber-400/80">'Computer Engineer'</span>,
              <br />
              <span className="ml-4 text-white/70">passions:</span> [
              <br />
              <span className="ml-8 text-indigo-400/80">'Web & AI'</span>,
              <br />
              <span className="ml-8 text-pink-400/80">'Gaming & Esports'</span>,
              <br />
              <span className="ml-8 text-sky-400/80">'Leadership'</span>
              <br />
              <span className="ml-4">]</span>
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
      
      {/* Background ambient glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
    </section>
  );
}
