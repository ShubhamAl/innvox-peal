"use client";

import { motion } from "framer-motion";
import { Mail, Globe, ArrowRight, Plus, MapPin } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setTimeout(() => setPending(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-40 pb-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Corporate Positioning */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-white" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">
                Inquiry Terminal
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase leading-[0.85] mb-10">
              Initiate <br /> 
              <span className="text-zinc-800">Growth.</span>
            </h1>

            <p className="text-base text-zinc-500 mb-16 max-w-sm font-medium leading-relaxed">
              We are currently accepting high-impact partnerships for Q3-Q4 2025. 
              Our team will conduct an initial feasibility audit upon submission.
            </p>

            <div className="space-y-12 border-l border-white/5 pl-8">
              <div className="group cursor-default">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2 group-hover:text-white transition-colors">Global Headquarters</p>
                <p className="text-white font-bold uppercase tracking-tight">Silicon Valley, CA</p>
              </div>

              <div className="group cursor-default">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2 group-hover:text-white transition-colors">Direct Channel</p>
                <p className="text-white font-bold uppercase tracking-tight">solutions@innovox.com</p>
              </div>

              <div className="group cursor-default">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2 group-hover:text-white transition-colors">Operational Status</p>
                <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-white font-bold uppercase tracking-tight">Accepting New Briefs</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Structural Form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form 
              onSubmit={handleSubmit}
              className="relative bg-[#0A0A0A] border border-white/5 p-8 md:p-16 shadow-2xl"
            >
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 mb-12">
                <div className="relative group">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 transition-colors group-focus-within:text-white">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="REQUIRED"
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-white transition-all text-sm font-bold uppercase tracking-widest"
                    required
                  />
                </div>
                
                <div className="relative group">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 transition-colors group-focus-within:text-white">Corporate Email</label>
                  <input 
                    type="email" 
                    placeholder="REQUIRED"
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-white transition-all text-sm font-bold uppercase tracking-widest"
                    required
                  />
                </div>

                <div className="relative group md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 transition-colors group-focus-within:text-white">Objective</label>
                  <select className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-white transition-all text-sm font-bold uppercase tracking-widest appearance-none cursor-pointer">
                    <option className="bg-[#0A0A0A]">Enterprise System Engineering</option>
                    <option className="bg-[#0A0A0A]">AI Architecture & Integration</option>
                    <option className="bg-[#0A0A0A]">Structural UX/UI Audit</option>
                    <option className="bg-[#0A0A0A]">Other Strategic Request</option>
                  </select>
                </div>

                <div className="relative group md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 transition-colors group-focus-within:text-white">Project Brief</label>
                  <textarea 
                    rows={4}
                    placeholder="DESCRIBE THE SCOPE..."
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-white transition-all text-sm font-bold uppercase tracking-widest resize-none"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={pending}
                className="group relative flex items-center justify-between w-full border border-white/10 bg-white px-8 py-6 transition-all hover:bg-zinc-200 disabled:opacity-50"
              >
                <span className="text-xs font-black uppercase tracking-[0.3em] text-black">
                  {pending ? "Processing..." : "Submit Inquiry"}
                </span>
                <div className="flex items-center gap-2">
                    <Plus size={16} className={`text-black transition-transform duration-500 ${pending ? 'rotate-45' : 'group-hover:rotate-90'}`} />
                </div>
              </button>

              <p className="mt-8 text-[9px] text-zinc-700 uppercase tracking-widest leading-loose">
                By submitting this brief, you agree to our data processing standards. 
                All inquiries are protected by non-disclosure protocols by default.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}