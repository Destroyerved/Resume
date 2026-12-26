import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useRef } from 'react';

type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  repo?: string;
  live?: string;
  private?: boolean;
};

const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'ADAS Globus CRM',
    description:
      'Production CRM and outreach platform for a US/Canada accounting-staffing firm. Contacts, deals, sequences, campaigns, and CAN-SPAM/CASL checks — in daily use since November 2026.',
    tags: ['TypeScript', 'PostgreSQL', 'Microsoft 365', 'n8n'],
    year: '2026',
    private: true,
  },
  {
    id: '02',
    title: 'VeinzPay',
    description:
      'Palm-vein payment platform: POS terminal, double-entry ledger, merchant settlement, and wallet apps. The terminal matches; the server decides every limit, balance, and PIN step.',
    tags: ['C++', 'Node.js', 'Razorpay', 'Android'],
    year: '2026',
    private: true,
  },
  {
    id: '03',
    title: 'OrbitDesk',
    description:
      "Open-source remote access to your own computers: screen, shell, files, and ports, from a browser, an Android app, or a terminal. Sessions are end-to-end encrypted, so the server can't read them.",
    tags: ['Electron', 'WebRTC', 'Node.js', 'Android'],
    year: '2026',
    repo: 'https://github.com/Destroyerved/orbitdesk',
    live: 'https://destroyerved.github.io/orbitdesk/app/',
  },
  {
    id: '04',
    title: 'Veinz.Co',
    description:
      "Investor site for VEINZ's palm-vein payment and identity product, with a scroll-driven 3D hand and a story told through the terminal, wall unit, and metro gate.",
    tags: ['Three.js', 'GSAP', 'Vite', 'Creative dev'],
    year: '2026',
    live: 'https://veinz-eta.vercel.app',
  },
  {
    id: '05',
    title: 'Domin8r',
    description:
      'Staffing automation for NHS Allocate BankStaff. Watches shift boards, matches nurses by skill, band, place, and availability, and alerts the team before a shift disappears.',
    tags: ['TypeScript', 'SQLite', 'Browser extension', 'Automation'],
    year: '2026',
    private: true,
  },
  {
    id: '06',
    title: 'Alexia',
    description:
      'Autonomous DevSecOps guardian built for the Nebius × NVIDIA hackathon: five agents that review, deploy, heal, secure, and snapshot a server — with RED→GREEN proof before any PR.',
    tags: ['Python', 'NVIDIA Nemotron', 'AI agents', 'DevSecOps'],
    year: '2026',
    repo: 'https://github.com/Destroyerved/Alexia',
  },
  {
    id: '07',
    title: 'Inventra',
    description:
      'Enterprise inventory and warehouse OS with a mobile floor terminal, 2D warehouse map, and an AI copilot. 2nd Runner Up at Codeversity 2026, IIT Gandhinagar.',
    tags: ['React 19', 'Express', 'Gemini 2.5', 'SQLite'],
    year: '2026',
    repo: 'https://github.com/Destroyerved/inventra-inventory-system',
    live: 'https://inventra-inventory-system.onrender.com/',
  },
];

const ARCHIVE = [
  {
    title: 'Recipe App',
    year: '2024',
    description: 'Ingredient-first recipe recommendations powered by Hugging Face models.',
  },
  {
    title: 'SkillSwap',
    year: '2024',
    description: 'Peer-learning marketplace for booking skill-exchange sessions.',
  },
  {
    title: 'PackPal',
    year: '2024',
    description: 'Weather-aware packing lists for trips, built around local storage.',
  },
  {
    title: 'AgroScore',
    year: '2023',
    description: 'Crop viability scoring from soil, climate, and market signals.',
  },
  {
    title: 'CancerDetect',
    year: '2024',
    description: 'Deep-learning screening aid with an explainable web interface.',
  },
  {
    title: 'ReveSoils',
    year: '2023',
    description: 'Soil-health analysis with crop and restoration recommendations.',
  },
  {
    title: 'Yojana Vahaan',
    year: '2023',
    description: 'Scheme discovery platform matched to eligibility and need.',
  },
  {
    title: 'Traffic Copilot',
    year: '2024',
    description: 'Real-time traffic insights and congestion forecasting dashboard.',
  },
];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['0 1', '1.2 1'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.article
      ref={cardRef}
      style={{ scale, opacity }}
      className="glass-panel group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border-white/5 p-6 transition-colors duration-500 hover:border-white/20 md:last:odd:col-span-2 lg:p-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-10 mix-blend-overlay"></div>

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="font-mono text-[10px] tracking-widest text-white/40">
          {project.year} — {project.id}
        </div>
        <div className="flex items-center gap-4">
          {project.private && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">
              Private
            </span>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 transition-colors hover:text-white"
              aria-label={`${project.title} source code on GitHub`}
            >
              <Github size={16} aria-hidden="true" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 transition-colors hover:text-white"
              aria-label={`${project.title} live site`}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-10">
        <h3 className="mb-4 text-2xl font-light text-white transition-colors duration-300 group-hover:text-emerald-400">
          {project.title}
        </h3>
        <p className="mb-6 max-w-xl text-sm font-light leading-relaxed text-white/60">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24" aria-labelledby="projects-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="sticky top-14 z-20 -mx-6 mb-8 flex items-end justify-between border-b border-white/5 bg-[#050505]/90 px-6 py-5 backdrop-blur-xl lg:top-[72px] lg:-mx-12 lg:px-12">
          <h2
            id="projects-heading"
            className="text-[40px] font-light leading-[0.85] tracking-tighter sm:text-[48px] lg:text-[72px]"
          >
            Selected <span className="font-serif italic">Works</span>
          </h2>
          <div className="hidden pb-2 text-[10px] uppercase tracking-[0.3em] text-white/40 lg:block">
            2023 — 2026
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              Archive
            </h3>
            <a
              href="https://github.com/destroyerved"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 transition-colors hover:text-white"
            >
              More on GitHub
              <ArrowUpRight
                size={12}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <ul>
            {ARCHIVE.map((project) => (
              <li
                key={project.title}
                className="flex flex-col gap-1 border-b border-white/5 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-12 shrink-0 font-mono text-[10px] tracking-widest text-white/40">
                  {project.year}
                </span>
                <h4 className="w-44 shrink-0 text-sm text-white/80">{project.title}</h4>
                <p className="text-sm font-light text-white/50">{project.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
