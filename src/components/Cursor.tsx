"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function Cursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Use MotionValues for high-performance hardware-accelerated movement
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Professional "Stiff" Spring: Less bounce, more precision
  const springConfig = { damping: 30, stiffness: 500, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);
    
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovered(!!target.closest("button, a, .group, select, input"));
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference flex items-center justify-center"
      style={{
        x,
        y,
        // Centering the cursor perfectly
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {/* Outer Square Brackets - High-end Tech feel */}
      <motion.div
        className="absolute w-10 h-10 border border-white/20"
        animate={{
          scale: isHovered ? 1.5 : 1,
          rotate: isHovered ? 90 : 0,
          borderRadius: isHovered ? "50%" : "2px", // Sharp to Round transition
          opacity: isHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      
      {/* Precision Crosshair Dot */}
      <motion.div 
        className="w-1.5 h-1.5 bg-white"
        animate={{ 
          scale: isHovered ? 0.5 : 1,
          borderRadius: isHovered ? "50%" : "0%" 
        }}
      />

      {/* Subtle Scan-line Effect on hover */}
      {isHovered && (
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 40 }}
          className="absolute h-[1px] bg-white/50"
        />
      )}
    </motion.div>
  );
}