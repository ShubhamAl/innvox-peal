"use client";

import { motion } from "framer-motion";

const stack = [
  "Next.js 15",
  "TypeScript 5.0",
  "Tailwind CSS",
  "Framer Motion",
  "PostgreSQL",
  "Prisma ORM",
  "Node.js",
  "Three.js",
  "Docker",
  "AWS Cloud",
  "Redis",
  "GraphQL"
];

export default function TechStack() {
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Structural Header */}
      <div className="container mx-auto px-6 mb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-white" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">
                Stack Infrastructure
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase">
              Core <span className="text-zinc-800">Technologies.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[11px] font-bold uppercase tracking-widest text-zinc-600 leading-relaxed">
            Standardized on enterprise-grade frameworks for maximum reliability and deployment velocity.
          </p>
        </div>
      </div>

      {/* Infinite Marquee 01: Forward Stream */}
      <div className="relative flex border-y border-white/5 bg-[#080808]">
        {/* Edge Fades for a "Lens" effect */}
        <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#050505] to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#050505] to-transparent" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap py-10"
        >
          {[...stack, ...stack].map((item, index) => (
            <div
              key={index}
              className="flex items-center px-12 border-r border-white/5"
            >
              <span className="mr-4 text-[10px] font-black text-zinc-800">
                {(index % stack.length + 1).toString().padStart(2, '0')}
              </span>
              <span className="text-xl md:text-2xl font-black tracking-[0.2em] text-zinc-500 uppercase transition-colors hover:text-white cursor-default">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Infinite Marquee 02: Reverse Stream (Subtle) */}
      <div className="relative flex border-b border-white/5">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap py-6"
        >
          {[...stack, ...stack].reverse().map((item, index) => (
            <div
              key={index}
              className="flex items-center px-12 border-r border-white/10"
            >
              <span className="text-[9px] font-black tracking-[0.3em] text-zinc-800 uppercase">
                {item} // System_Ready
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}