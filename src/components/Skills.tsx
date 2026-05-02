import { motion } from 'motion/react';

const SKILLS = [
  { category: 'Languages & Core', items: ['Python', 'JavaScript', 'C/C++', 'HTML/CSS'] },
  { category: 'Frameworks & Dev', items: ['React.js', 'Git/GitHub', 'API Integration'] },
  { category: 'Specialization', items: ['Web App Dev', 'ML Model Deployment', 'Game Dev'] },
  { category: 'Professional', items: ['Digital Strategy', 'Team Leadership', 'Graphic Design'] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-[#050505]" aria-labelledby="skills-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 flex flex-col items-start gap-4">
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">Expertise & Toolset</div>
          <h2 className="text-[48px] lg:text-[72px] font-light leading-[0.85] tracking-tighter">
            Technical <span className="italic font-serif">Arsenal</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((group, groupIdx) => (
            <motion.div 
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="glass-panel p-8 rounded-xl flex flex-col h-full relative overflow-hidden group border-white/5"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[60px] leading-none pointer-events-none group-hover:opacity-20 transition-opacity">
                {'0' + (groupIdx + 1)}
              </div>
              <h4 className="text-[11px] uppercase tracking-widest text-white/80 mb-6 font-semibold">{group.category}</h4>
              <ul className="flex flex-col gap-3 mt-auto text-sm text-white/60 font-mono">
                {group.items.map((item, i) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-white/20">{'>'}</span> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          
          <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-8 glass-panel border-white/5 p-8 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
            <div className="flex flex-col relative z-10">
              <span className="text-4xl lg:text-5xl font-light italic font-serif leading-none mb-2 text-white">9+</span>
              <span className="text-[9px] uppercase tracking-widest text-white/40">Projects Built</span>
            </div>
            
            <div className="hidden sm:flex space-x-3 relative z-10">
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
            </div>

            <div className="flex flex-col sm:items-end relative z-10">
              <span className="text-4xl lg:text-5xl font-light leading-none mb-2 text-white">4+</span>
              <span className="text-[9px] uppercase tracking-widest text-white/40">Hackathon Prototypes Built</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
