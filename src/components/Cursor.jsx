import { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const Cursor = () => {
  const [cursorText, setCursorText] = useState("");
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // More fluid spring config
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const hoverData = target.getAttribute('data-cursor');
      if (hoverData) {
        setCursorText(hoverData);
        setIsHovering(true);
      } else if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setCursorText("OPEN");
        setIsHovering(true);
      } else {
        setCursorText("");
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[99999] mix-blend-difference flex items-center justify-center text-dark font-bold text-[10px] shadow-[0_0_15px_rgba(255,255,255,0.5)]"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovering ? 80 : 16,
        height: isHovering ? 80 : 16,
        backgroundColor: isHovering ? "#ffffff" : "#ff2d2d",
        boxShadow: isHovering ? "0 0 40px rgba(255,255,255,0.8)" : "0 0 15px rgba(255,45,45,0.8)"
      }}
    >
      <motion.span 
        className="uppercase tracking-tighter mix-blend-difference"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 1 : 0 }}
      >
        {cursorText}
      </motion.span>
    </motion.div>
  );
};

export default Cursor;
