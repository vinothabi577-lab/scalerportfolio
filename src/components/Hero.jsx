import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const dimsRef = useRef({ w: typeof window !== 'undefined' ? window.innerWidth : 0, h: typeof window !== 'undefined' ? window.innerHeight : 0 });

  const frameCount = 240;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio, 2);

    const updateCanvasSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dimsRef.current = { w, h };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);
    };

    updateCanvasSize();

    const currentFrame = (index) => `/frames/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;
    const imgObjects = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      imgObjects.push(img);
    }

    const airbnb = { frame: 0 };
    let lastRenderedFrame = -1;

    const render = () => {
      if (airbnb.frame === lastRenderedFrame) return;
      lastRenderedFrame = airbnb.frame;

      const img = imgObjects[airbnb.frame];
      if (img && img.complete && img.naturalWidth > 0) {
        context.save();
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.restore();

        const { w, h } = dimsRef.current;
        const scale = Math.max(w / img.width, h / img.height);
        const x = (w / 2) - (img.width / 2) * scale;
        const y = (h / 2) - (img.height / 2) * scale;
        context.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    tl.to(airbnb, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render,
    }, 0);

    tl.to(".hero-content", {
      y: -200,
      ease: "none",
    }, 0);

    imgObjects[0].onload = render;

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateCanvasSize();
        lastRenderedFrame = -1;
        render();
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-dark">
      <div className="sticky top-0 left-0 w-full h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
        
        <div className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay">
          <svg className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="hero-content z-10 mix-blend-difference">
            <h1 className="text-giant mb-2 md:mb-4 drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] overflow-hidden text-center">
              {"VINOTH".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    duration: 1.5, 
                    delay: 0.5 + (i * 0.1), 
                    ease: [0.76, 0, 0.24, 1] 
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="font-heading text-sm md:text-xl lg:text-2xl tracking-[0.2em] md:tracking-[0.3em] uppercase opacity-80 mb-2 leading-relaxed"
            >
              "I DON'T FOLLOW TRENDS.<br className="md:hidden" />
              I CREATE VISUALS THAT MAKE PEOPLE STOP."
            </motion.p>
            
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-accent/20 via-accent to-accent/20 mx-auto my-4 md:my-6 origin-center shadow-[0_0_15px_rgba(255,45,45,0.8)]" 
            />
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="text-[10px] md:text-sm lg:text-base uppercase tracking-[0.2em] md:tracking-widest font-light"
            >
              Creative Developer & Video Editor
            </motion.p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.2em] opacity-40 uppercase">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
