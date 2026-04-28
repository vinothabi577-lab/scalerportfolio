import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

const Work = () => {
  const [activeTab, setActiveTab] = useState('WEBSITES');

  const websites = [
    { title: "MADHU FITNESS", category: "FITNESS & HEALTH", img: "/projects/madhufitness.png", url: "https://madhufitness.netlify.app/" },
    { title: "K SQUARE", category: "RESTAURANT & FOOD", img: "/projects/ksquare.png", url: "https://ksquaredemo.vercel.app/" },
    { title: "IDEOVATE", category: "GROWTH STUDIO", img: "/projects/ideovate.png", url: "https://ideovate1.vercel.app/" },
    { title: "7UP ANIMATION", category: "3D VISUALIZATION", img: "/projects/sevenup.png", url: "https://7up-animation.netlify.app/" },
  ];

  const videos = [
    { title: "CINEMATIC STORY", category: "REEL EDIT", img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800", url: "https://www.instagram.com/reel/DWrnBexCERV/" },
    { title: "URBAN VIBES", category: "TRANSITION", img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800", url: "https://www.instagram.com/reel/DUNuCjjj8Vx/" },
    { title: "MOTION DYNAMICS", category: "DYNAMICS", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800", url: "https://www.instagram.com/reel/DRHS7RMj_Sm/" },
    { title: "VISUAL JOURNEY", category: "SOCIAL MEDIA", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", url: "https://www.instagram.com/reel/DUftu82j9J6/" },
  ];

  const currentItems = activeTab === 'WEBSITES' ? websites : videos;

  return (
    <section className="bg-dark/80 backdrop-blur-xl py-20 px-6 md:px-20 min-h-screen relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 md:mb-24 gap-8">
        <h2 className="text-giant drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">SELECTED WORK</h2>
        
        <div className="flex gap-6 md:gap-10">
          {['WEBSITES', 'VIDEO EDITS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] md:text-sm tracking-[0.3em] uppercase font-bold relative py-2 transition-all cursor-none ${
                activeTab === tab ? "text-gradient-accent drop-shadow-[0_0_10px_rgba(255,45,45,0.5)]" : "text-light/40 hover:text-light"
              }`}
              data-cursor="SWITCH"
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="tabUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent to-red-500 shadow-[0_0_10px_rgba(255,45,45,0.8)]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20"
          >
            {currentItems.map((item, i) => (
              <motion.a
                key={`${activeTab}-${i}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                className="group cursor-none block"
                data-cursor={activeTab === 'WEBSITES' ? "VIEW" : "PLAY"}
              >
                <div className="relative overflow-hidden aspect-video rounded-xl glass-panel p-2">
                  <div className="w-full h-full relative overflow-hidden rounded-lg">
                    <motion.div 
                      className="absolute inset-0 bg-dark z-10 origin-top"
                      initial={{ scaleY: 1 }}
                      whileInView={{ scaleY: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: [0.76, 0, 0.24, 1] }}
                    />
                    <motion.img 
                      src={item.img} 
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/40 to-transparent mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 z-20">
                      {activeTab === 'WEBSITES' ? (
                        <div className="bg-light/90 backdrop-blur-md text-dark p-4 md:p-6 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                          <ExternalLink size={24} className="md:w-8 md:h-8" />
                        </div>
                      ) : (
                        <div className="bg-accent/90 backdrop-blur-md text-light p-4 md:p-6 rounded-full shadow-[0_0_30px_rgba(255,45,45,0.8)]">
                          <Play size={24} className="md:w-8 md:h-8" fill="currentColor" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 md:mt-8 flex justify-between items-start px-2">
                  <div>
                    <h3 className="text-xl md:text-3xl font-heading font-black tracking-tight group-hover:text-gradient transition-all">{item.title}</h3>
                    <p className="inline-block px-3 py-1 mt-2 md:mt-3 text-[10px] font-mono tracking-widest glass-pill text-light/80 border-accent/20 group-hover:border-accent/50 transition-colors">{item.category}</p>
                  </div>
                  <span className="text-white/20 font-mono text-lg md:text-xl group-hover:text-accent/50 transition-colors">0{i + 1}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Work;
