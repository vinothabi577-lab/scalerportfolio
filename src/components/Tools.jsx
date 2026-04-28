import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

const ToolBlock = ({ category, tools, delay }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="border border-white/10 p-8 bg-white/[0.02] relative group overflow-hidden rounded-2xl backdrop-blur-md transition-colors duration-500 hover:border-white/20"
    >
      {/* Flashlight Glow Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 z-0"
        animate={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,45,45,0.15), transparent 40%)`,
        }}
      />
      
      {/* Animated Top Border */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-in-out z-10" />
      
      <h3 className="text-accent font-mono text-[10px] tracking-widest mb-8 relative z-10 uppercase flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(255,45,45,0.8)]" />
        {category}
      </h3>
      
      <div className="flex flex-wrap gap-3 relative z-10">
        {tools.map((tool, i) => (
          <motion.span 
            key={i} 
            whileHover={{ scale: 1.05, y: -3 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: delay + (i * 0.05) }}
            className="px-5 py-2.5 border border-white/10 text-white/80 text-sm font-medium rounded-full bg-white/5 hover:text-white hover:border-accent hover:bg-accent/20 hover:shadow-[0_0_20px_rgba(255,45,45,0.4)] transition-all duration-300 cursor-none"
            data-cursor="HOVER"
          >
            {tool}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

const Tools = () => {
  return (
    <section className="bg-dark py-20 px-6 md:px-20 relative border-t border-white/5 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-accent font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] mb-8 md:mb-12 flex items-center gap-4"
        >
          <div className="w-8 h-[1px] bg-accent/50" />
          / ARSENAL
        </motion.div>

        <h2 className="text-3xl md:text-7xl font-heading font-black leading-[1.1] text-light mb-12 md:mb-16 flex flex-wrap gap-x-4 gap-y-2">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            TOOLS I
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-gradient-accent drop-shadow-[0_0_15px_rgba(255,45,45,0.3)]"
          >
            USE.
          </motion.span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <ToolBlock 
            category="Video Editing" 
            tools={["CapCut PC", "Handbrake"]} 
            delay={0.1}
          />
          <ToolBlock 
            category="Design & Build Agents" 
            tools={["Antigravity", "Stitch", "Lovable", "v0", "Dyad"]} 
            delay={0.2}
          />
          <ToolBlock 
            category="Web & Infrastructure" 
            tools={["Vercel", "Netlify", "Namecheap", "GitHub", "React", "Tailwind CSS"]} 
            delay={0.3}
          />
          <ToolBlock 
            category="Artificial Intelligence" 
            tools={["Gemini", "Perplexity", "Claude", "Open Code", "n8n", "ChatGPT", "Veo 3", "Wisk", "Flow"]} 
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default Tools;
