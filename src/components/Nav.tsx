import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const SOCIALS = [
  { href: 'https://www.github.com/destroyerved', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/vedsharma17', label: 'LinkedIn' },
  { href: 'mailto:ved.anilsharma@gmail.com', label: 'Email' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505] via-[#050505]/95 to-transparent"
        aria-hidden="true"
      />

      <nav
        className="relative z-50 flex items-center justify-between px-6 py-5 lg:px-12 lg:py-7"
        aria-label="Main navigation"
      >
        <a
          href="#top"
          onClick={close}
          className="text-xs font-bold tracking-[0.3em] uppercase text-white hover:text-white/70 transition-colors"
        >
          Ved Sharma — B.Tech '28
        </a>

        <div className="hidden md:flex items-center gap-8 text-[10px] tracking-widest uppercase text-white/60">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 hover:text-white hover:border-white/40 transition-colors"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#050505] px-6 pb-10 pt-28 md:hidden"
          >
            <div className="flex flex-col">
              {LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="flex items-center justify-between border-b border-white/10 py-5 text-4xl font-light tracking-tight text-white/90 hover:text-white transition-colors"
                >
                  {link.label}
                  <span className="font-mono text-[10px] tracking-widest text-white/30">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-5">
              <a
                href="mailto:ved.anilsharma@gmail.com"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                ved.anilsharma@gmail.com
              </a>
              <div className="flex gap-6 text-[10px] uppercase tracking-widest text-white/40">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
