import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const totalFrames = 240;
    let loadedCount = 0;

    // Batch preloading with concurrency control — prevents browser from
    // choking on 240 simultaneous HTTP requests which saturates the connection pool
    const preloadImages = async () => {
      const BATCH_SIZE = 12; // Load 12 frames at a time

      for (let batch = 0; batch < totalFrames; batch += BATCH_SIZE) {
        const promises = [];
        const end = Math.min(batch + BATCH_SIZE, totalFrames);

        for (let i = batch; i < end; i++) {
          const img = new Image();
          const frameNum = String(i + 1).padStart(3, '0');
          img.src = `/frames/ezgif-frame-${frameNum}.jpg`;

          const promise = new Promise((resolve) => {
            img.onload = () => {
              loadedCount++;
              setProgress(Math.round((loadedCount / totalFrames) * 100));
              resolve();
            };
            img.onerror = () => {
              loadedCount++;
              setProgress(Math.round((loadedCount / totalFrames) * 100));
              resolve();
            };
          });
          promises.push(promise);
        }

        await Promise.all(promises);
      }

      setTimeout(() => {
        setIsDone(true);
        setTimeout(onLoaded, 800);
      }, 500);
    };

    preloadImages();
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-dark flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative">
            <motion.h1 
              className="text-light font-heading text-4xl md:text-6xl font-black italic tracking-tighter glitch mb-8"
              animate={{ opacity: [1, 0.5, 1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
            >
              LOADING EXPERIENCE...
            </motion.h1>
            
            <div className="w-64 h-[2px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            
            <div className="mt-4 flex justify-between font-mono text-xs tracking-widest text-white/40">
              <span>INITIALIZING SYSTEM</span>
              <span>{progress}%</span>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-10 text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
            Vinoth Portfolio © 2026 / v1.0.4
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
