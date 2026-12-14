import { motion } from 'motion/react';

const FACTS = [
  'B.Tech Computer Engineering — 2028',
  'Builder @ ADAS Globus Pro & Veinz',
  'Operations Head @ Computer Science & Gaming Club',
  '2nd Runner Up — Codeversity 2026, IIT Gandhinagar',
];

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-32" aria-labelledby="about-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-32 lg:col-span-4">
            <motion.h2
              id="about-heading"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-[48px] font-light leading-[0.85] tracking-tighter lg:text-[72px]"
            >
              The <br className="hidden lg:block" />
              <span className="font-serif italic">Story</span>
            </motion.h2>
          </div>

          <div className="flex flex-col gap-10 font-sans text-lg font-light leading-relaxed text-white/80 lg:col-span-8 lg:text-xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              I'm a Computer Engineering student who learns by shipping. My work sits
              where full-stack engineering meets AI and payments — usually built end to
              end, from the data model and API to the last pixel.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-2xl text-white/60"
            >
              Right now I'm building a production CRM for ADAS Globus Pro, used daily by
              an offshore accounting firm, and VeinzPay, a palm-vein payment platform. I
              also serve as Operations Head at CSGC and work across operations and
              recruitment at Persistence, managing hybrid teams and solving real-time
              problems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl"
            >
              I care about systems that hold up under real use: clean data models,
              honest interfaces, and software people can trust with money, health, or
              their work. That's the thread from Alexia's security agents to Inventra's
              warehouse ledger.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 max-w-2xl space-y-4 font-mono"
            >
              {FACTS.map((fact, index) => (
                <div
                  key={fact}
                  className="flex items-center space-x-4 border-l border-white/20 py-2 pl-4"
                >
                  <span className="text-[10px] tracking-widest text-white/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] text-white/60">// {fact}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
