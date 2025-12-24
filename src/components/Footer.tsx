"use client";

import Link from "next/link";
import { ShieldCheck, Cpu } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050505] pt-12 pb-16 border-t border-white/5 overflow-hidden">
      {/* Background Micro-Detail */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/[0.01] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          
          {/* Brand & Technical Status */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-black tracking-tighter text-white uppercase">
                Innovox<span className="text-zinc-700">.Systems</span>
              </span>
              <div className="flex items-center gap-2">
                <ShieldCheck size={10} className="text-emerald-500" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                  Encrypted // Protocol 4.0
                </span>
              </div>
            </div>

            <div className="hidden md:block h-10 w-px bg-white/5" />

            <div className="max-w-[200px]">
              <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-500 leading-relaxed font-medium">
                Standardizing software delivery for enterprise infrastructure.
              </p>
            </div>
          </div>

          {/* Functional Links & Terminal Info */}
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-700">Compliance</span>
              <div className="flex gap-6">
                <Link href="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Privacy</Link>
                <Link href="/terms" className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Terms</Link>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-700">Connect</span>
              <div className="flex gap-6">
                <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Github</a>
              </div>
            </div>

            <div className="flex flex-col gap-3 pl-6 border-l border-white/5">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-700">Instance</span>
              <div className="flex items-center gap-2">
                <Cpu size={12} className="text-zinc-600" />
                <span className="text-[10px] font-mono text-zinc-500">v1.0.4-node_01</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Final Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-zinc-700">
            © {currentYear} Innovox Systems International Inc.
          </p>
          <div className="flex gap-8 items-center">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-800">Local Time: 22:05 GMT</span>
            <div className="h-1 w-1 rounded-full bg-zinc-800" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-800">Status: Nominal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}