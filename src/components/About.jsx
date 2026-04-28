import { motion } from 'framer-motion';

const About = () => {
  const sentence = "I BUILD DIGITAL EXPERIENCES THAT DON'T JUST LOOK GOOD — THEY PERFORM.";
  const words = sentence.split(" ");

  return (
    <section className="min-h-screen bg-dark py-20 px-6 md:px-20 relative flex items-center overflow-hidden">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="absolute top-20 right-[-10vw] text-[20vw] font-black text-white/5 select-none pointer-events-none hidden md:block">
        ABOUT
      </div>
      
      <div className="max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-accent font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] mb-8 md:mb-12 flex items-center gap-4"
        >
          <div className="w-8 h-[1px] bg-accent/50" />
          / PHILOSOPHY
        </motion.div>

        <h2 className="flex flex-wrap gap-x-3 gap-y-1 md:gap-x-4 md:gap-y-2">
          {words.map((word, i) => {
            const isHighlight = word === "PERFORM." || word === "EXPERIENCES";
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.05,
                  ease: [0.76, 0, 0.24, 1]
                }}
                className={`text-3xl md:text-5xl lg:text-7xl font-heading font-black leading-[1.1] ${isHighlight ? 'text-gradient-accent drop-shadow-[0_0_15px_rgba(255,45,45,0.3)]' : 'text-light'}`}
              >
                {word}
              </motion.span>
            );
          })}
        </h2>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-12 md:mt-20 flex flex-col md:flex-row gap-10 items-start md:items-center"
        >
          <div className="flex flex-col gap-6 md:gap-8 w-full md:w-1/2">
            <div className="text-white/40 text-base md:text-lg lg:text-xl leading-relaxed font-light">
              Bridging the gap between cinematic storytelling and technical excellence. 
              I specialize in crafting interfaces that feel as dynamic as a well-edited 
              sequence. No templates. No generic layouts. Just raw, impactful creative.
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-4">
              <div className="flex-1 border border-white/10 p-5 md:p-6 bg-white/[0.02] relative overflow-hidden group backdrop-blur-sm">
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-accent/50 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                <div className="text-accent font-mono text-[9px] md:text-[10px] tracking-widest mb-2 relative z-10">CURRENTLY PURSUING</div>
                <div className="text-xl md:text-2xl lg:text-3xl font-heading font-black text-white mb-1 relative z-10">12th Commerce</div>
                <div className="text-white/40 text-xs md:text-sm font-light relative z-10">Higher Secondary</div>
              </div>
              
              <div className="flex-1 border border-white/10 p-5 md:p-6 bg-white/[0.02] relative overflow-hidden group backdrop-blur-sm">
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-accent/50 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                <div className="text-accent font-mono text-[9px] md:text-[10px] tracking-widest mb-2 relative z-10">ACADEMICS</div>
                <div className="text-xl md:text-2xl lg:text-3xl font-heading font-black text-white mb-1 relative z-10">95%+</div>
                <div className="text-white/40 text-xs md:text-sm font-light relative z-10">SSLC (10th Grade)</div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 h-[2px] bg-gradient-to-r from-accent/50 to-transparent hidden lg:block" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
