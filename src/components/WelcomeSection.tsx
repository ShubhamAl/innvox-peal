"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Microscope, HeartPulse } from 'lucide-react';

const WelcomeSection = () => {
  // Brand Color Updated: #1EADBD
  const themeColor = "#1EADBD";

  const benefits = [
    {
      title: "Expert Care",
      desc: "Qualified dermatologists with years of specialized clinical experience.",
      icon: <Microscope size={32} strokeWidth={1.5} />,
      delay: 0.1
    },
    {
      title: "Advanced Tech",
      desc: "State-of-the-art, FDA-approved treatments for precision results.",
      icon: <Sparkles size={32} strokeWidth={1.5} />,
      delay: 0.2
    },
    {
      title: "Holistic Path",
      desc: "Combining medical science with lifestyle and nutritional guidance.",
      icon: <HeartPulse size={32} strokeWidth={1.5} />,
      delay: 0.3
    }
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Luxury Elements - Updated to Brand Teal */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-[#1EADBD]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-[#1EADBD]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Visually Rich Image Composition */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-[60px] overflow-hidden border-[12px] border-white shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop" 
                alt="Skincare treatment"
                className="w-full h-[500px] object-cover"
              />
            </motion.div>
            
            {/* Floating "Science" Badge - Updated to Brand Color */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-6 z-20 bg-[#1EADBD] text-white p-4 rounded-full shadow-xl flex flex-col items-center justify-center text-center w-32 h-32"
            >
              <span className="text-xl font-bold italic leading-tight">100%</span>
              <span className="text-[10px] uppercase font-bold tracking-tighter">Clinical</span>
            </motion.div>

            {/* Decorative Dots Pattern - Updated to Brand Color */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 opacity-20 hidden lg:block">
               <div className="grid grid-cols-5 gap-4">
                 {[...Array(25)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#1EADBD]" />
                 ))}
               </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[#1EADBD] font-bold tracking-[0.3em] uppercase text-xs mb-4"
            >
              Discover Dermaveda
            </motion.p>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-8"
            >
              Where Medical Science <br /> 
              <span className="italic font-serif text-[#1EADBD]">Meets Wellness.</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-slate-600 text-lg leading-relaxed mb-10 border-l-4 border-[#1EADBD]/20 pl-6"
            >
              Healthy skin and hair are reflections of overall well-being. We combine cutting-edge technology with personalized treatment plans to restore your natural glow.
            </motion.p>

            <div className="space-y-6">
              {benefits.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: item.delay }}
                  className="group flex items-start gap-6 p-4 rounded-2xl hover:bg-[#1EADBD]/5 transition-all cursor-default"
                >
                  <div className="p-3 bg-white shadow-md rounded-xl text-[#1EADBD] group-hover:bg-[#1EADBD] group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;