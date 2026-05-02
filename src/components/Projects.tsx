import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useRef } from 'react';

const PROJECTS = [
  {
    id: '01',
    title: 'Recipe App',
    description: 'React.js app with reverse cooking recommendation via ingredient-based Hugging Face ML models. Features local storage handling and API integration.',
    tags: ['React.js', 'Vercel', 'Hugging Face', 'API integration'],
    year: '2024',
  },
  {
    id: '02',
    title: 'SkillSwap',
    description: 'Peer learning platform enabling users to exchange skills via session-based bookings. Includes basic matching logic and a no-code backend.',
    tags: ['UI Design', 'No-code Backend', 'Prototyping'],
    year: '2024',
  },
  {
    id: '03',
    title: 'PackPal',
    description: 'Smart travel packing assistant web app that generates optimized packing lists based on trip duration, weather, and activities.',
    tags: ['Web App', 'API Integration', 'Local Storage'],
    year: '2024',
  },
  {
    id: '04',
    title: 'AgroScore',
    description: 'Smart crop viability scoring tool to help farmers assess crop suitability based on soil type, climate data, and market trends.',
    tags: ['Data Analysis', 'Scoring System', 'UI'],
    year: '2023',
  },
  {
    id: '05',
    title: 'CancerDetect',
    description: 'AI-Powered Cancer Detection System. A deep learning model to detect potential cancer indicators from patient images and diagnostic reports with a web interface.',
    tags: ['Deep Learning', 'XAI', 'Web App', 'Python'],
    year: '2024',
  },
  {
    id: '06',
    title: 'ReveSoils',
    description: 'Soil Quality Analysis Assistant. An AI-driven web platform that assesses soil health using pH, nutrient balance, and suggests suitable crops and restoration methods.',
    tags: ['AI', 'Recommendation Engine', 'Web'],
    year: '2023',
  },
  {
    id: '07',
    title: 'Inventra',
    description: 'Smart Inventory Management System. A full-stack platform with real-time stock tracking, low-stock alerts, and efficient CRUD operations.',
    tags: ['Full Stack', 'Database', 'Dashboard'],
    year: '2024',
  },
  {
    id: '08',
    title: 'Yojana Vahaan',
    description: 'Government Scheme Access Platform built to simplify discovery and access to schemes based on eligibility, category, and user needs.',
    tags: ['UI/UX', 'Platform Dev', 'Data Structuring'],
    year: '2023',
  },
  {
    id: '09',
    title: 'Traffic Copilot',
    description: 'Smart Traffic Management Assistant. Intelligent system to optimize traffic flow using real-time data insights, predictive analysis, and congestion detection.',
    tags: ['Real-time', 'Predictive Analysis', 'Dashboard'],
    year: '2024',
  }
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0], index: number }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1", "1.2 1"] // starts when top of card hits bottom of viewport, ends when top hits slightly above
  });
  
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <motion.div 
      ref={cardRef}
      style={{ scale, opacity }}
      className="group glass-panel rounded-xl p-8 flex flex-col justify-between transition-all duration-500 min-h-[300px] border-white/5 hover:border-white/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none mix-blend-overlay"></div>
      <div className="flex justify-between items-start mb-12 relative z-10">
        <div className="text-[10px] text-white/40 tracking-widest font-mono">{project.year} — {project.id}</div>
        <div className="flex gap-3 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a href="#" className="text-white/40 hover:text-white transition-colors">
            <Github size={16} />
          </a>
          <a href="#" className="text-white/40 hover:text-white transition-colors">
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      
      <div className="relative z-10">
        <h3 className="text-2xl font-light mb-4 text-white group-hover:text-emerald-400 transition-colors duration-300">{project.title}</h3>
        <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] px-2 py-1 border border-white/10 bg-white/5 rounded-full text-white/60 font-mono tracking-wider">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative" aria-labelledby="projects-heading">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="sticky top-0 bg-[#050505]/80 backdrop-blur-xl z-20 py-8 mb-12 flex items-center justify-between border-b border-white/5">
          <h2 id="projects-heading" className="text-[48px] lg:text-[72px] font-light leading-[0.85] tracking-tighter">
            Selected <span className="italic font-serif">Works</span>
          </h2>
          <div className="hidden lg:block text-[10px] uppercase tracking-[0.3em] text-white/40">2023 — 2025</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
