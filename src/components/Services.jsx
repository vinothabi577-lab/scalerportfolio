import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Globe, ArrowUpRight } from 'lucide-react';

const ServiceBlock = ({ title, icon: Icon, details, color }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex-1 group min-h-[40vh] md:min-h-[60vh] border-b md:border-b-0 md:border-r border-white/5 last:border-b-0 md:last:border-r-0 overflow-hidden flex flex-col justify-end p-8 md:p-12 transition-all duration-700 backdrop-blur-md"
      animate={{ 
        flex: isHovered ? 1.5 : 1,
        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0)' 
      }}
    >
      {/* Glow Effect on Hover */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none mix-blend-screen"
        style={{ background: `radial-gradient(circle, ${color} 0%, transparent 50%)` }}
      />

      <div className="absolute top-8 left-8 md:top-12 md:left-12 opacity-10 group-hover:opacity-40 transition-opacity duration-700">
        <Icon size={80} className="md:w-[120px] md:h-[120px] drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
      </div>

      <div className="relative z-10">
        <motion.div
          animate={{ y: isHovered ? -20 : 0 }}
          className="mb-4"
        >
          <div className="w-10 md:w-12 h-[2px] bg-gradient-to-r from-accent to-accent/20 mb-4 md:mb-6 shadow-[0_0_10px_rgba(255,45,45,0.8)]" />
          <h3 className="text-3xl md:text-5xl lg:text-7xl font-heading font-black text-light leading-none">
            {title}
          </h3>
        </motion.div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 md:mt-6"
            >
              <ul className="space-y-2 md:space-y-3">
                {details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 text-light/80 text-base md:text-lg">
                    <ArrowUpRight size={14} className="md:w-4 md:h-4 text-accent" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Services = () => {
  return (
    <section className="bg-dark/80 relative backdrop-blur-xl border-t border-white/10 z-10">
      <div className="flex flex-col md:flex-row h-full">
        <ServiceBlock 
          title="VIDEO EDITING"
          icon={Video}
          color="rgba(255, 45, 45, 0.15)"
          details={["Short-form Edits", "Cinematic Reels", "Brand Ads", "High-octane Cuts"]}
        />
        <ServiceBlock 
          title="WEBSITE DEV"
          icon={Globe}
          color="rgba(100, 100, 255, 0.1)"
          details={["Websites that Convert", "Landing Pages", "High-Impact UI", "Creative Dev"]}
        />
      </div>
    </section>
  );
};

export default Services;
