import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#050505] pb-10 pt-32">
      <div className="container mx-auto flex flex-col items-center px-6 text-center lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 text-[10px] uppercase tracking-[0.3em] text-white/50">
            What's Next
          </div>

          <h2 className="mb-8 text-balance text-[56px] font-light leading-[0.85] tracking-tighter sm:text-[80px] lg:text-[100px]">
            Let's build <br className="hidden sm:block" />
            <span className="font-serif italic">something.</span>
          </h2>

          <p className="mx-auto mb-10 max-w-lg text-balance text-sm font-light leading-relaxed text-white/60 sm:text-base">
            I'm open to internships, freelance builds, and teams working on hard, useful
            problems. Email is the fastest way to reach me.
          </p>

          <a
            href="mailto:ved.anilsharma@gmail.com"
            className="group inline-flex items-center gap-3 border-b border-white pb-1 text-xs uppercase tracking-widest transition-all duration-300 hover:border-white/50 hover:text-white/70"
          >
            Get in touch
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>

      <footer className="mt-24 border-t border-white/10 pt-8">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 text-[10px] uppercase tracking-widest text-white/40 md:flex-row lg:px-12">
          <div>Based in Ahmedabad & Gandhinagar, India</div>
          <div className="flex space-x-6">
            <a
              href="https://www.github.com/destroyerved"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vedsharma17"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="mailto:ved.anilsharma@gmail.com"
              className="transition-colors hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
        <div className="container mx-auto mt-6 flex flex-col items-center justify-between gap-2 px-6 text-[10px] tracking-wide text-white/25 md:flex-row lg:px-12">
          <span>© 2026 Ved Sharma</span>
          <span>Built with React, TypeScript & Tailwind</span>
        </div>
      </footer>
    </section>
  );
}
