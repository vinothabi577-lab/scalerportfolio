import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import FooterParticles from './FooterParticles';

const Counter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-6xl md:text-8xl font-heading font-black text-accent mb-2">
        {count}+
      </div>
      <div className="text-xs tracking-[0.4em] uppercase text-white/40">{label}</div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark pt-32 pb-10 px-10 md:px-20 border-t border-white/10 relative overflow-hidden">
      <FooterParticles />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-40 relative z-10">
        <Counter value="50" label="Projects Edited" />
        <Counter value="100" label="Hours Created" />
        <Counter value="04" label="Global Clients" />
      </div>

      <div className="flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full px-4"
        >
          <h2 className="mb-12 font-heading font-black uppercase text-[clamp(3rem,11vw,9rem)] leading-[0.9]">
            LET’S BUILD SOMETHING PEOPLE REMEMBER.
          </h2>

          <a
            href="https://wa.me/+919072820565?text=Hi%20Vinoth,%20I'd%20like%20to%20work%20with%20you!"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-6 text-2xl md:text-4xl font-heading font-bold text-light hover:text-accent transition-colors cursor-none"
            data-cursor="HELLO"
          >
            GET IN TOUCH
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowRight size={40} className="text-accent" />
            </motion.div>
          </a>
        </motion.div>
      </div>

      <div className="mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 font-mono text-[10px] tracking-[0.3em] uppercase text-white/20 relative z-10">
        <div className="flex gap-10">
          <a href="#" className="hover:text-light transition-colors">Instagram</a>
          <a href="#" className="hover:text-light transition-colors">Twitter</a>
          <a href="#" className="hover:text-light transition-colors">LinkedIn</a>
        </div>

        <div>© 2026 VINOTH — ALL RIGHTS RESERVED</div>

        <div>DESIGNED BY VINOTH</div>
      </div>
    </footer>
  );
};

export default Footer;
