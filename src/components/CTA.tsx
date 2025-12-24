"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative py-40 overflow-hidden bg-[#050505] border-t border-white/5">
      {/* Background: Subtle Structural Grid Section */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '100px 100px' }} />

      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-10 flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              Q3-Q4 Availability Open
            </span>
          </motion.div>

          {/* Monumental Typography */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] text-white uppercase mb-16"
          >
            Architecting <br />
            <span className="text-zinc-800">The Future.</span>
          </motion.h2>

          {/* Professional Action Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row items-stretch gap-px bg-white/10 border border-white/10"
          >
            <button className="group flex items-center justify-between gap-12 bg-[#050505] hover:bg-white hover:text-black transition-all duration-500 px-12 py-8 text-xs font-black uppercase tracking-[0.3em] text-white">
              Consultation Brief
              <ArrowRight className="transition-transform group-hover:translate-x-2" size={18} />
            </button>
            <button className="group flex items-center justify-between gap-12 bg-[#050505] hover:bg-zinc-900 transition-all duration-500 px-12 py-8 text-xs font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-white">
              View Methodology
              <ArrowUpRight size={18} />
            </button>
          </motion.div>

          {/* Structured Site Index (The Footer) */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-40 w-full border-t border-white/5 pt-16 grid grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-6 text-left"
          >
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <span className="text-lg font-black tracking-tighter text-white uppercase">Innovox</span>
              <p className="mt-4 max-w-xs text-xs font-medium text-zinc-500 leading-relaxed uppercase tracking-widest">
                Precision engineering for the global enterprise. Scalable solutions for complex digital challenges.
              </p>
            </div>

            {/* Sitemap Columns */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Navigation</span>
              <div className="flex flex-col gap-2 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                <Link href="/" className="hover:text-white transition-colors">Index</Link>
                <Link href="/work" className="hover:text-white transition-colors">Archive</Link>
                <Link href="/services" className="hover:text-white transition-colors">Solutions</Link>
                <Link href="/contact" className="hover:text-white transition-colors">Inquiry</Link>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-4">
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Legal</span>
              <div className="flex flex-col gap-2 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
                <span className="hover:text-white cursor-pointer transition-colors">Compliance</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end gap-6">
              <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest">
                <Globe size={14} className="text-zinc-600" />
                Global / English (US)
              </div>
              <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-[0.3em] lg:text-right">
                © 2025 Innovox Systems Inc. <br />
                All Rights Reserved.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}