import { motion } from 'framer-motion';

const About = () => {
  const sentence = "I BUILD DIGITAL EXPERIENCES THAT DON'T JUST LOOK GOOD — THEY PERFORM.";
  const words = sentence.split(" ");

  return (
    <section className="min-h-screen bg-dark py-32 px-10 md:px-20 relative flex items-center overflow-hidden">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="absolute top-20 right-[-10vw] text-[20vw] font-black text-white/5 select-none pointer-events-none">
        ABOUT
      </div>
      
      <div className="max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-accent font-mono text-xs uppercase tracking-[0.4em] mb-12 flex items-center gap-4"
        >
          <div className="w-8 h-[1px] bg-accent/50" />
          / PHILOSOPHY
        </motion.div>

        <h2 className="flex flex-wrap gap-x-4 gap-y-2">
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
                className={`text-4xl md:text-7xl font-heading font-black leading-[1.1] ${isHighlight ? 'text-gradient-accent drop-shadow-[0_0_15px_rgba(255,45,45,0.3)]' : 'text-light'}`}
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
          className="mt-20 flex flex-col md:flex-row gap-10 items-start md:items-center"
        >
          <div className="w-full md:w-1/2 text-white/40 text-lg md:text-xl leading-relaxed font-light">
            Bridging the gap between cinematic storytelling and technical excellence. 
            I specialize in crafting interfaces that feel as dynamic as a well-edited 
            sequence. No templates. No generic layouts. Just raw, impactful creative.
          </div>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-accent/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
