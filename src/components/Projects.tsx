"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Nova Dashboard",
    category: "SaaS Infrastructure",
    year: "2024",
    image: "/project1.jpg", 
    tags: ["Next.js", "Enterprise"],
  },
  {
    title: "Aether Mobile",
    category: "Financial Ecosystem",
    year: "2023",
    image: "/project2.jpg",
    tags: ["Fintech", "Security"],
  },
  {
    title: "Quantum Engine",
    category: "Neural Network",
    year: "2024",
    image: "/project3.jpg",
    tags: ["AI", "Automation"],
  },
];

export default function Projects() {
  return (
    <section className="relative py-32 bg-[#050505]" id="projects">
      <div className="container mx-auto px-6">
        
        {/* Professional Header - Precision Layout */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-zinc-700" />
              <span className="text-xs font-black uppercase tracking-[0.4em] text-zinc-500">Case Studies</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-black tracking-tight text-white uppercase leading-[0.85]">
              Proven <br /> <span className="text-zinc-800">Deliverables.</span>
            </h2>
          </div>
          <Link 
            href="/work" 
            className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-white"
          >
            Explore All Archives 
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ArrowUpRight size={20} />
            </div>
          </Link>
        </div>

        {/* Projects Structural Grid */}
        <div className="flex flex-col gap-px bg-white/5 border-y border-white/5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="group relative grid grid-cols-1 md:grid-cols-12 items-center bg-[#050505] py-12 transition-all hover:bg-zinc-900/30 px-4 md:px-8"
            >
              {/* Metadata Column */}
              <div className="md:col-span-3 mb-6 md:mb-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2">
                   [{project.year}] &mdash; {project.category}
                </p>
                <div className="flex gap-2">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-[9px] px-2 py-0.5 border border-zinc-800 text-zinc-500 rounded-full uppercase font-bold">
                            {tag}
                        </span>
                    ))}
                </div>
              </div>

              {/* Title Column */}
              <div className="md:col-span-6">
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase group-hover:translate-x-4 transition-transform duration-500">
                  {project.title}
                </h3>
              </div>

              {/* Image Preview & Action */}
              <div className="md:col-span-3 flex justify-end items-center gap-8">
                {/* Small Hover Image Reveal */}
                <div className="hidden lg:block w-32 h-20 overflow-hidden grayscale opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 rounded-sm">
                    <div className="w-full h-full bg-zinc-800 animate-pulse" /> {/* Replace with actual Image */}
                </div>
                
                <button className="h-14 w-14 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Plus className="group-hover:rotate-90 transition-transform duration-500" size={24} />
                </button>
              </div>

              {/* Decorative Scanline */}
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white/20 transition-all duration-700 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        {/* Closing Stat */}
        <div className="mt-20 flex justify-between items-center text-zinc-600">
            <span className="text-[10px] font-bold uppercase tracking-widest">Efficiency through engineering</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">&copy; 2025 Innovox Solutions</span>
        </div>
      </div>
    </section>
  );
}