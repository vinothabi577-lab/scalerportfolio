import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Marquee = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -1000]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-1000, 0]);

  return (
    <section ref={container} className="bg-dark py-20 md:py-40 overflow-hidden relative">
      <div className="flex flex-col gap-4 md:gap-10">
        <motion.div style={{ x: x1 }} className="flex whitespace-nowrap gap-10 md:gap-20">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-giant text-transparent opacity-20" style={{ WebkitTextStroke: "1px #f1f1f1" }}>
              SELECTED WORK SELECTED WORK
            </span>
          ))}
        </motion.div>
        
        <motion.div style={{ x: x2 }} className="flex whitespace-nowrap gap-10 md:gap-20">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-giant text-accent">
              CREATIVE DIRECTION DIGITAL DESIGN
            </span>
          ))}
        </motion.div>

        <motion.div style={{ x: x1 }} className="flex whitespace-nowrap gap-10 md:gap-20">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-giant text-transparent opacity-20" style={{ WebkitTextStroke: "1px #f1f1f1" }}>
              VIDEO EDITING WEB DEVELOPMENT
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
