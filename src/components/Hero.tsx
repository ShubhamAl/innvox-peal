"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  // Updated Branding: #1EADBD
  const themeColor = "text-[#1EADBD]";
  const btnColor = "bg-[#1EADBD]";
  const shadowColor = "shadow-[#1EADBD]/20";
  const glowColor = "bg-[#1EADBD]/5";

  return (
    /* Increased pt-32 to provide more breathing room below the fixed Navbar */
    <section className="relative min-h-[90vh] flex items-center bg-[#F9FBFB] overflow-hidden pt-32 pb-20">
      
      {/* Soft background glow - Updated to new brand color */}
      <div className={`absolute top-0 right-0 w-1/3 h-full ${glowColor} rounded-l-[100px] pointer-events-none hidden lg:block`} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${themeColor} mb-4`}
            >
              Expert Dermatological Care
            </motion.span>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              Your Journey to <br />
              <span className={themeColor}>Radiant Skin</span> & <br />
              Lustrous Hair
            </h1>
            
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Expert dermatological care combining advanced medical treatments with personalized wellness approaches.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`${btnColor} text-white px-10 py-4 rounded-full font-bold shadow-xl ${shadowColor} flex items-center gap-2 transition-all`}
                >
                  Book Appointment
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              
              <Link href="/services">
                <button className="bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-full font-bold hover:bg-slate-50 hover:border-[#1EADBD]/30 transition-all">
                  View Services
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Clinical Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[500px] lg:h-[600px] w-full"
          >
            <div className="relative h-full w-full rounded-[60px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Dermatology Clinic"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Floating info box - Updated accent */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl max-w-[260px] border border-slate-50"
            >
              <div className={`w-8 h-1 ${btnColor} mb-3 rounded-full`} />
              <p className="text-sm font-bold text-slate-900 mb-2">Personalized Approach</p>
              <p className="text-xs text-slate-500 italic leading-relaxed">
                "Healthy skin and hair are reflections of overall well-being."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;