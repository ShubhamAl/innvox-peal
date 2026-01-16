"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

const Transformation = () => {
  // Brand Color Updated: #1EADBD
  const themeColor = "text-[#1EADBD]";
  const themeBg = "bg-[#1EADBD]";

  const results = [
    {
      category: "Skin Rejuvenation",
      title: "Acne Scar Treatment",
      duration: "12 Weeks",
      // High-quality clinical result representation
      image: "https://images.unsplash.com/photo-1512290902246-37b8c4943039?q=80&w=2070&auto=format&fit=crop",
      tag: "95% Success"
    },
    {
      category: "Hair Restoration",
      title: "PRP Hair Growth",
      duration: "6 Months",
      // High-quality hair density representation
      image: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2073&auto=format&fit=crop",
      tag: "Visible Density"
    },
    {
      category: "Aesthetics",
      title: "Anti-Aging Fillers",
      duration: "Instant",
      // High-quality aesthetic result representation
      image: "https://images.unsplash.com/photo-1620916566398-39f1143f7c0e?q=80&w=1974&auto=format&fit=crop",
      tag: "Natural Look"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="text-center md:text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className={`inline-block text-xs font-bold uppercase tracking-[0.3em] ${themeColor} mb-4`}
            >
              Real Results
            </motion.span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              Experience the <br />
              <span className="italic font-serif text-slate-400">Transformation</span>
            </h2>
          </div>
          
          <div className="hidden md:block">
            <Link href="/gallery">
              <button className="px-8 py-4 rounded-full border border-slate-200 font-bold text-slate-900 hover:border-[#1EADBD]/40 hover:text-[#1EADBD] transition-all flex items-center gap-2">
                View Full Gallery <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {results.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[500px] rounded-[40px] overflow-hidden shadow-xl"
            >
              {/* Background Image */}
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/20 to-transparent" />

              {/* Tag - Updated blur effect */}
              <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-bold uppercase tracking-widest">
                {item.tag}
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#1EADBD" className="text-[#1EADBD]" />
                  ))}
                </div>
                <p className="text-[#1EADBD] text-xs font-bold uppercase tracking-widest mb-1">
                  {item.category}
                </p>
                <h4 className="text-2xl font-bold text-white mb-4">{item.title}</h4>
                
                <div className="flex items-center justify-between py-4 border-t border-white/10">
                  <span className="text-white/60 text-xs">Treatment Period:</span>
                  <span className="text-white font-bold text-xs">{item.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile-only CTA */}
        <div className="mt-10 md:hidden flex justify-center">
            <Link href="/gallery">
              <button className={`px-8 py-4 rounded-full ${themeBg} text-white font-bold shadow-lg shadow-[#1EADBD]/30`}>
                View More Results
              </button>
            </Link>
        </div>
      </div>
    </section>
  );
};

export default Transformation;