import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { ExternalLink, Terminal, Cpu, Database, Activity, Globe } from 'lucide-react';

const ProjectCard = ({ title, category, description, img, url, index, delay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const getIcon = (cat) => {
    const c = cat.toLowerCase();
    if (c.includes('machine') || c.includes('ml')) return <Cpu size={24} />;
    if (c.includes('wellness')) return <Activity size={24} />;
    if (c.includes('system')) return <Database size={24} />;
    if (c.includes('finance')) return <Globe size={24} />;
    return <Terminal size={24} />;
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative border border-white/5 bg-white/[0.01] rounded-[2.5rem] overflow-hidden backdrop-blur-sm transition-all duration-700 min-h-[500px] flex flex-col cursor-none"
      data-cursor="EXPLORE"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
        <div className="absolute inset-0 border border-accent/40 rounded-[2.5rem]" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/20 via-transparent to-accent/5" />
      </div>

      <motion.span 
        style={{ transform: "translateZ(-100px)" }}
        className="absolute top-[-5%] left-[-5%] text-[8rem] md:text-[15rem] font-black text-white/[0.02] select-none group-hover:text-accent/[0.05] transition-colors duration-1000"
      >
        0{index + 1}
      </motion.span>

      <div className="p-8 md:p-12 relative z-10 flex flex-col h-full flex-1">
        <div className="flex justify-between items-start mb-12">
          <motion.div 
            animate={{ 
                scale: isHovered ? 1.2 : 1,
                rotate: isHovered ? 15 : 0,
                backgroundColor: isHovered ? "rgba(255,45,45,0.2)" : "rgba(255,255,255,0.03)"
            }}
            className="p-4 md:p-5 rounded-[1.5rem] border border-white/10 text-accent shadow-[0_0_30px_rgba(255,45,45,0.15)] transition-colors"
          >
            {getIcon(category)}
          </motion.div>
          
          <motion.a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 90 }}
            className="p-4 rounded-full bg-white/5 text-white/20 hover:text-white hover:bg-accent transition-all duration-500"
          >
            <ExternalLink size={20} className="md:w-6 md:h-6" />
          </motion.a>
        </div>

        <div className="mt-auto transform-gpu" style={{ transform: "translateZ(80px)" }}>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: delay + 0.4 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 md:w-12 h-[2px] bg-accent/50 group-hover:w-20 transition-all duration-700" />
            <p className="text-accent font-mono text-[10px] tracking-[0.4em] uppercase">{category}</p>
          </motion.div>
          
          <h3 className="text-3xl md:text-5xl font-heading font-black text-light leading-[1] tracking-tighter mb-4 group-hover:text-accent transition-all duration-700">
            {title}
          </h3>
          <p className="text-white/40 text-xs md:text-sm leading-relaxed max-w-[280px] font-light group-hover:text-white/70 transition-colors duration-500">
            {description}
          </p>
        </div>

        <motion.div 
          style={{ filter: "grayscale(100%) brightness(0.8)", transform: "translateZ(40px)" }}
          className="absolute bottom-[-2%] right-[-2%] w-[70%] md:w-[80%] h-[40%] md:h-[50%] opacity-[0.04] group-hover:opacity-[0.2] group-hover:filter-none transition-all duration-1000 group-hover:scale-110 pointer-events-none rotate-6 group-hover:rotate-0"
        >
            <img src={img} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-2xl" />
        </motion.div>
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.7\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />
    </motion.div>
  );
};

const Projects = () => {
  const projectList = [
    { 
        title: "PLANT DISEASE DETECTOR", 
        category: "AI / MACHINE LEARNING", 
        description: "AI-powered vision system that identifies agricultural diseases from leaf images with high accuracy.",
        img: "https://images.unsplash.com/photo-1530836361413-b470576b7e89?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
    { 
        title: "DEPRESSION HEALER", 
        category: "AI / MENTAL WELLNESS", 
        description: "An empathetic AI companion designed to provide therapeutic support and mental health tracking.",
        img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
    { 
        title: "FOCUS OS", 
        category: "SYSTEM / PRODUCTIVITY", 
        description: "A minimalist, high-performance operating environment designed to eliminate digital distractions.",
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
    { 
        title: "STUDY BUDDY", 
        category: "AI / EDUCATION", 
        description: "Intelligent learning assistant that generates summaries, flashcards, and personalized study paths.",
        img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
    { 
        title: "DIGIT RECOGNIZER", 
        category: "ML / COMPUTER VISION", 
        description: "Neural network implementation capable of processing and classifying handwritten numerical data.",
        img: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
    { 
        title: "FINANCIAL TRACKER", 
        category: "FINANCE / WEB APP", 
        description: "Comprehensive wealth management dashboard with automated expense categorization and forecasting.",
        img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800", 
        url: "#" 
    },
  ];

  return (
    <section className="bg-dark py-20 md:py-40 px-6 md:px-20 border-t border-white/5 relative z-20 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-full whitespace-nowrap opacity-[0.02] font-heading font-black text-[40vw] md:text-[25vw] pointer-events-none select-none">
        INNOVATION ARCHIVE INNOVATION ARCHIVE
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 mb-20 md:mb-40">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="text-accent font-mono text-[10px] md:text-xs uppercase tracking-[0.5em] mb-8 md:mb-12 flex items-center gap-6"
            >
              <div className="w-8 md:w-12 h-[1px] bg-accent" />
              02 / EXPERIMENTAL LAB
            </motion.div>

            <h2 className="text-4xl md:text-6xl lg:text-[10rem] font-heading font-black leading-[0.9] text-light tracking-[0.05em] uppercase">
              Beyond The <br />
              <span className="text-gradient-accent">Codebase.</span>
            </h2>
          </div>
          
          <div className="lg:col-span-4 flex flex-col justify-end items-start md:items-end text-left md:text-right">
             <p className="text-white/40 font-mono text-[10px] md:text-xs leading-loose max-w-[300px] mb-8">
                A collection of research-driven software and AI models developed to solve complex human challenges.
             </p>
             <div className="hidden md:flex w-20 h-20 rounded-full border border-white/10 items-center justify-center animate-spin-slow">
                <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,45,45,1)]" />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projectList.map((project, i) => (
            <ProjectCard key={i} {...project} index={i} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
