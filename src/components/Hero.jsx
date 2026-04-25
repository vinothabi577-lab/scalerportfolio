import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const frameCount = 240;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const currentFrame = (index) => `/frames/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

    const imgObjects = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      imgObjects.push(img);
    }

    const airbnb = { frame: 0 };

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      const img = imgObjects[airbnb.frame];
      if (img && img.complete) {
        // Center cover logic
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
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

    // Parallax text
    tl.to(".hero-content", {
      y: -200,
      ease: "none",
    }, 0);

    imgObjects[0].onload = render;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-dark">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
        
        {/* Grain Overlay - Using SVG Filter for performance and reliability */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay">
          <svg className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="hero-content z-10 mix-blend-difference">
            <h1 className="text-giant mb-4 drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] overflow-hidden flex gap-[0.1em]">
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
              className="font-heading text-lg md:text-2xl tracking-[0.3em] uppercase opacity-80 mb-2"
            >
              "I DON’T FOLLOW TRENDS.<br />
              I CREATE VISUALS THAT MAKE PEOPLE STOP."
            </motion.p>
            
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="h-[1px] w-24 bg-gradient-to-r from-accent/20 via-accent to-accent/20 mx-auto my-6 origin-center shadow-[0_0_15px_rgba(255,45,45,0.8)]" 
            />
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="text-sm md:text-base uppercase tracking-widest font-light"
            >
              Creative Developer & Video Editor
            </motion.p>
          </div>
        </div>

        {/* Scroll Indicator */}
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
