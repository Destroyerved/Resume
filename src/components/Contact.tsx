import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-[#050505]">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-8">What's Next</div>
          
          <h2 className="text-[64px] sm:text-[88px] lg:text-[100px] font-light tracking-tighter leading-[0.85] mb-12">
            Let's build <br className="hidden sm:block"/> 
            <span className="italic font-serif">something.</span>
          </h2>
          
          <a href="mailto:ved.anilsharma@gmail.com" className="group inline-flex items-center gap-4 text-xs tracking-widest uppercase border-b border-white pb-1 hover:text-white/70 hover:border-white/70 transition-all duration-300">
            Get in touch
          </a>
        </motion.div>
      </div>
      
      <footer className="mt-32 pt-8 border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] tracking-widest uppercase text-white/20">
          <div>Based in Ahmedabad & Gandhinagar, India</div>
          <div className="flex space-x-6">
            <a href="https://www.github.com/destroyerved" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/vedsharma17" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
