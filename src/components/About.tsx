import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 relative" aria-labelledby="about-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-4 sticky top-32">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[48px] lg:text-[72px] font-light leading-[0.85] tracking-tighter"
            >
              The <br className="hidden lg:block"/> 
              <span className="italic font-serif">Story</span>
            </motion.div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-12 font-sans font-light text-xl lg:text-2xl leading-relaxed text-white/80">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              I am an energetic Computer Engineering student specializing in building impactful web and AI solutions. As the Gaming Head of the Computer Science & Gaming Club, I lead esports events and digital campaigns that significantly boost community engagement.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white/50 max-w-2xl"
            >
              Beyond coding, I'm currently working as an Operations Executive and Recruitment Consultant, where I manage hybrid teams across borders, resolve real-time problems, and ensure smooth organizational operations.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl"
            >
              I combine creativity with technical precision, integrating product thinking and practical engineering to build solutions ranging from AI cancer detection to smart crop scoring systems.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 space-y-4 max-w-2xl font-mono"
            >
              <div className="flex items-center space-x-4 border-l border-white/20 pl-4 py-2">
                <span className="text-[10px] text-white/30 tracking-widest">01</span>
                <span className="text-xs text-white/60">// B.Tech Computer Engineering (2028)</span>
              </div>
              <div className="flex items-center space-x-4 border-l border-white/20 pl-4 py-2">
                <span className="text-[10px] text-white/30 tracking-widest">02</span>
                <span className="text-xs text-white/60">// OOH Executive & Recruiter @ Persistence</span>
              </div>
              <div className="flex items-center space-x-4 border-l border-white/20 pl-4 py-2">
                <span className="text-[10px] text-white/30 tracking-widest">03</span>
                <span className="text-xs text-white/60">// Gaming Head @ CSGC</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
