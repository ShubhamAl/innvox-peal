"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Very subtle movement for a professional feel
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15, 
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const smoothX = useSpring(mousePosition.x, { damping: 30, stiffness: 120 });
  const smoothY = useSpring(mousePosition.y, { damping: 30, stiffness: 120 });

  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-20"
    >
      {/* ================= ARCHITECTURAL BACKGROUND ================= */}
      <div className="absolute inset-0 z-0">
        {/* The Precision Grid - Static but zooms on scroll */}
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Vertical Structural Beams - Continuous Slow Drift */}
        <div className="absolute inset-0 flex justify-around px-20 opacity-[0.03]">
          {[1, 2, 3, 4].map((i) => (
            <motion.div 
              key={i}
              animate={{ y: [-20, 20] }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: i }}
              className="w-px h-full bg-gradient-to-b from-transparent via-white to-transparent"
            />
          ))}
        </div>

        {/* Professional "Key Light" - Follows Mouse Slightly */}
        <motion.div 
          style={{ x: smoothX, y: smoothY }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" 
        />
      </div>

      {/* ================= PROFESSIONAL CONTENT ================= */}
      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          
          {/* Industry Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
          >
            <Globe size={14} className="text-zinc-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
              Global Software Engineering
            </span>
          </motion.div>

          {/* Sharp Typography */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-5xl md:text-8xl font-black tracking-tight leading-none text-white uppercase"
          >
            Engineering <br /> 
            <span className="text-zinc-500">Excellence.</span>
          </motion.h1>

          {/* Clean Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 max-w-2xl text-base md:text-lg text-zinc-400 leading-relaxed font-medium"
          >
            Providing high-performance digital solutions for enterprise scale. 
            We specialize in architectural integrity and future-proof deployment.
          </motion.p>

          {/* Structured Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <button className="flex items-center gap-3 rounded-lg bg-white px-10 py-4 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-zinc-200 active:scale-95">
              Get an Audit
              <ArrowRight size={16} />
            </button>

            <button className="rounded-lg border border-white/10 bg-transparent px-10 py-4 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-white/5">
              Our Methodology
            </button>
          </motion.div>

          {/* Minimalist Data Points */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1 }}
            className="mt-24 flex gap-12 border-t border-white/5 pt-10"
          >
            {[
              { label: "Active Clients", val: "200+" },
              { label: "Uptime Rate", val: "99.9%" },
              { label: "Code Quality", val: "A+" }
            ].map((stat, i) => (
              <div key={i} className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{stat.label}</p>
                <p className="text-xl font-bold text-white">{stat.val}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}