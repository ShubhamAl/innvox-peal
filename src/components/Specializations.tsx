"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flower2, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const Specializations = () => {
  // Brand Color Updated: #1EADBD
  const themeColor = "text-[#1EADBD]";
  const themeBg = "bg-[#1EADBD]";
  const themeBorder = "border-[#1EADBD]";

  const categories = [
    {
      title: "Skin Care",
      description: "Advanced clinical treatments for acne, aging, and pigmentation with medical precision.",
      // High-end Dermatology Image
      image: "https://images.unsplash.com/photo-1579152276532-a39c7efc9024?q=80&w=2070&auto=format&fit=crop",
      link: "/services/skin",
      services: ["Acne & Scarring", "Anti-Aging Fillers", "Melasma Therapy", "Skin Brightening"],
      icon: <Sparkles className={themeColor} size={28} />
    },
    {
      title: "Hair Care",
      description: "Comprehensive restoration therapies including PRP and medical management for density.",
      // High-end Hair/Scalp Therapy Image
      image: "https://images.unsplash.com/photo-1620331311520-246422ff83f9?q=80&w=2072&auto=format&fit=crop",
      link: "/services/hair",
      services: ["Hair Fall Control", "PRP Bio-Therapy", "Scalp Treatments", "Density Restoration"],
      icon: <Flower2 className={themeColor} size={28} />
    }
  ];

  return (
    <section className="py-24 bg-[#F9FBFB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`inline-block text-xs font-bold uppercase tracking-[0.3em] ${themeColor} mb-4`}
            >
              Our Expertise
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight"
            >
              Clinical Excellence for <br />
              <span className="italic font-serif text-slate-400">Skin & Hair</span>
            </motion.h3>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid lg:grid-cols-2 gap-16">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="group relative"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative h-[450px] w-full rounded-[50px] overflow-hidden shadow-2xl bg-slate-200">
                <img 
                  src={cat.image} 
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80" />
                
                {/* Text Content inside Image Overlay */}
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                      {cat.icon}
                    </div>
                    <h4 className="text-4xl font-bold text-white tracking-tight">{cat.title}</h4>
                  </div>
                  <p className="text-white/70 max-w-sm text-sm leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Service List Floating Glass Card */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="mx-6 -mt-12 relative z-20 bg-white/80 backdrop-blur-xl border border-white shadow-xl p-8 rounded-[35px] transition-all"
              >
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-8">
                  {cat.services.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-800 text-xs font-bold uppercase tracking-wide">
                      <CheckCircle2 size={16} className={themeColor} />
                      {s}
                    </div>
                  ))}
                </div>
                
                <Link href={cat.link}>
                  <button className={`w-full py-4 rounded-2xl font-bold border-2 ${themeBorder} ${themeColor} hover:${themeBg} hover:text-white transition-all duration-500 flex items-center justify-center gap-2 group/btn`}>
                    Explore {cat.title} 
                    <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specializations;