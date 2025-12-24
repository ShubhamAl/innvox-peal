"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  Code2, Cpu, Fingerprint, Globe2, ArrowUpRight, Plus 
} from "lucide-react";
import { useRef, MouseEvent } from "react";

const services = [
  {
    id: "01",
    title: "Enterprise Web Systems",
    description: "Architecting scalable, resilient web infrastructures using Next.js and Microservices.",
    icon: Code2,
    className: "md:col-span-2",
  },
  {
    id: "02",
    title: "Neural Automation",
    description: "Integrating proprietary LLMs into existing business workflows.",
    icon: Cpu,
    className: "md:col-span-1",
  },
  {
    id: "03",
    title: "Product Strategy",
    description: "User-centric design systems built for market dominance and retention.",
    icon: Globe2,
    className: "md:col-span-1",
  },
  {
    id: "04",
    title: "Cyber Security",
    description: "Security-first engineering to protect your most valuable digital assets.",
    icon: Fingerprint,
    className: "md:col-span-2",
  },
];

function ServiceCard({ service, index }: { service: any; index: number }) {
  const Icon = service.icon;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      className={`group relative overflow-hidden border border-white/5 bg-[#0A0A0A] p-10 ${service.className}`}
    >
      {/* Precision Scanning Beam Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(255,255,255,0.03), transparent 80%)`
          ),
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex justify-between items-start mb-12">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">
              Module {service.id}
            </span>
            <div className="h-px w-8 bg-zinc-800 transition-all group-hover:w-16 group-hover:bg-white" />
          </div>
          <Icon size={24} className="text-zinc-500 group-hover:text-white transition-colors duration-500" />
        </div>

        <div>
          <h3 className="text-2xl font-bold tracking-tight text-white uppercase mb-4">
            {service.title}
          </h3>
          <p className="text-sm md:text-base text-zinc-500 leading-relaxed font-medium transition-colors group-hover:text-zinc-300">
            {service.description}
          </p>
        </div>

        <div className="mt-auto pt-10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-white transition-colors">
            Learn Methodology <ArrowUpRight size={14} />
          </div>
          <Plus size={16} className="text-zinc-800 group-hover:rotate-90 transition-transform duration-500" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-6">
        
        {/* Professional Header Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-white" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-zinc-500">
              Our Expertise
            </span>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase leading-none">
              Strategic <br /> <span className="text-zinc-700">Solutions.</span>
            </h2>
            <p className="max-w-md text-zinc-500 font-medium leading-relaxed">
              We deploy advanced technical frameworks to solve systemic business challenges. 
              Our approach is rooted in architectural integrity and data-driven logic.
            </p>
          </div>
        </div>

        {/* Structured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        {/* Bottom Detailed CTA */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-between py-10 border-t border-white/5">
            <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest mb-4 md:mb-0">
                Tailored Engagement Models Available
            </p>
            <button className="flex items-center gap-4 text-white hover:gap-6 transition-all duration-300 font-black uppercase tracking-widest text-xs">
                Inquire about custom modules <ArrowUpRight size={16} className="text-zinc-500" />
            </button>
        </div>
      </div>
    </section>
  );
}