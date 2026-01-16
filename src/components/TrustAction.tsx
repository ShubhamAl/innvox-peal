"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Calendar, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

const TrustAction = () => {
  // Brand Color Updated: #1EADBD
  const themeColor = "#1EADBD";

  return (
    <section className="py-24 bg-[#F9FBFB] relative overflow-hidden">
      {/* Decorative Blur Background - Updated to Brand Teal */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1EADBD]/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Boutique Testimonial */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-6 opacity-10">
              <Quote size={120} color={themeColor} />
            </div>
            
            <h3 className={`text-sm font-bold uppercase tracking-[0.3em] text-[${themeColor}] mb-8`}>
              Patient Experiences
            </h3>
            
            <div className="space-y-12">
              <blockquote className="relative">
                <p className="text-2xl lg:text-3xl font-medium text-slate-800 leading-relaxed italic font-serif">
                  "The transformation in my skin texture and confidence has been life-changing. The team at Dermaveda doesn't just treat symptoms; they care for you holistically."
                </p>
                <footer className="mt-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden ring-2 ring-[#1EADBD]/20">
                    <img 
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop" 
                      alt="Patient" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Ananya Sharma</p>
                    <p className="text-xs text-[#1EADBD] uppercase font-bold tracking-widest">Advanced Skin Therapy</p>
                  </div>
                </footer>
              </blockquote>
            </div>

            {/* Quick Clinic Info Bits */}
            <div className="grid grid-cols-2 gap-6 mt-16 pt-12 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-[#1EADBD]" />
                <span className="text-xs font-bold text-slate-600 uppercase">Dombivli, MH</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-[#1EADBD]" />
                <span className="text-xs font-bold text-slate-600 uppercase">Mon - Sat: 10AM - 8PM</span>
              </div>
            </div>
          </motion.div>

          {/* Right: High-End Booking CTA Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[50px] shadow-2xl p-10 lg:p-14 relative border border-slate-50"
          >
            <div className="absolute -top-6 right-10 bg-[#1EADBD] text-white p-4 rounded-2xl shadow-xl flex items-center gap-2">
              <Calendar size={20} />
              <span className="text-xs font-bold uppercase tracking-wider">Fast Booking</span>
            </div>

            <h4 className="text-3xl font-bold text-slate-900 mb-4">Start Your Glow Today</h4>
            <p className="text-slate-500 mb-10 leading-relaxed">
              Ready for a personalized consultation? Join over 1,000+ satisfied patients who trusted Dermaveda with their skin and hair journey.
            </p>

            <div className="space-y-4">
              <Link href="/contact" className="block">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#1EADBD] text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-[#1EADBD]/20 transition-all flex items-center justify-center gap-3"
                >
                  Book Consultation
                </motion.button>
              </Link>
              <a 
                href="tel:+917400332377" 
                className="block text-center py-5 rounded-2xl border-2 border-slate-100 font-bold text-slate-700 hover:bg-slate-50 hover:border-[#1EADBD]/20 transition-all"
              >
                Call: +91 7400332377
              </a>
            </div>

            <p className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-widest font-bold">
              Guaranteed Medical Confidentiality
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default TrustAction;