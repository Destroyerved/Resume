import { motion } from 'motion/react';

const SKILLS = [
  {
    category: 'Languages & Core',
    items: ['TypeScript', 'JavaScript', 'Python', 'C / C++', 'SQL'],
  },
  {
    category: 'Frameworks & Dev',
    items: ['React 19', 'Node.js / Express', 'Tailwind CSS', 'Vite', 'Docker'],
  },
  {
    category: 'AI & Systems',
    items: ['Gemini 2.5', 'NVIDIA Nemotron', 'RAG pipelines', 'ML deployment', 'REST APIs'],
  },
  {
    category: 'Product & Leadership',
    items: ['Product thinking', 'Team leadership', 'Ops & recruitment', 'UI/UX & design'],
  },
];

const STATS = [
  { value: '20+', label: 'Projects Built' },
  { value: '4+', label: 'Hackathon Builds' },
  { value: '3', label: 'Live Products' },
];

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[#050505] py-24" aria-labelledby="skills-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 flex flex-col items-start gap-4">
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">
            Expertise & Toolset
          </div>
          <h2
            id="skills-heading"
            className="text-[48px] font-light leading-[0.85] tracking-tighter lg:text-[72px]"
          >
            Technical <span className="font-serif italic">Arsenal</span>
          </h2>
          <p className="max-w-md text-sm font-light leading-relaxed text-white/50">
            The stack I reach for when an idea has to survive contact with real users.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-xl border-white/5 p-7 lg:p-8"
            >
              <div className="pointer-events-none absolute right-0 top-0 p-4 font-mono text-[60px] leading-none opacity-10 transition-opacity group-hover:opacity-20">
                {'0' + (groupIndex + 1)}
              </div>
              <h3 className="mb-6 text-[11px] font-semibold uppercase tracking-widest text-white/80">
                {group.category}
              </h3>
              <ul className="mt-auto flex flex-col gap-3 font-mono text-sm text-white/60">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-white/25">{'>'}</span> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel relative mt-8 overflow-hidden rounded-xl border-white/5 p-8">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-20"></div>
          <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col ${
                  index > 0 ? 'sm:border-l sm:border-white/10 sm:pl-8' : ''
                }`}
              >
                <span className="mb-2 font-serif text-4xl font-light italic leading-none text-white lg:text-5xl">
                  {stat.value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/50">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
