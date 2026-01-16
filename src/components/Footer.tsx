"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ArrowUp, Send } from 'lucide-react';

const Footer = () => {
  const themeColor = "#1EADBD";
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Linkedin, href: "#" }
  ];

  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Subtle branding glow at the top of the footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#1EADBD]/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Column (Span 4) */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="inline-block">
              <Image 
                src="/logo.png" 
                alt="Dermaveda Logo" 
                width={200} 
                height={60} 
                className="brightness-0 invert object-contain h-12 w-auto"
              />
            </Link>
            <p className="text-slate-400 text-base leading-relaxed max-w-sm">
              Experience the fusion of medical science and aesthetic excellence. 
              Dermaveda is dedicated to your skin and hair wellness journey 
              with personalized, clinical care.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, backgroundColor: themeColor }}
                  href={social.href} 
                  className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full text-white transition-all duration-300 border border-white/10"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Column (Span 4) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Services</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/services/skin" className="hover:text-[#1EADBD] transition-colors">Skin Rejuvenation</Link></li>
                <li><Link href="/services/skin" className="hover:text-[#1EADBD] transition-colors">Acne Management</Link></li>
                <li><Link href="/services/hair" className="hover:text-[#1EADBD] transition-colors">Hair Restoration</Link></li>
                <li><Link href="/services/hair" className="hover:text-[#1EADBD] transition-colors">PRP Bio-Therapy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Support</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="/about" className="hover:text-[#1EADBD] transition-colors">About Us</Link></li>
                <li><Link href="/gallery" className="hover:text-[#1EADBD] transition-colors">Our Results</Link></li>
                <li><Link href="/contact" className="hover:text-[#1EADBD] transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-[#1EADBD] transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact & CTA Column (Span 4) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 backdrop-blur-sm relative overflow-hidden group">
              {/* Decorative circle in the card */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#1EADBD]/10 rounded-full blur-2xl group-hover:bg-[#1EADBD]/20 transition-all" />
              
              <h4 className="text-xl font-bold mb-3">Instant Booking</h4>
              <p className="text-slate-400 text-sm mb-6">Need expert advice? Chat with our clinical coordinator now.</p>
              
              <Link href="https://wa.me/917400332377" className="block">
                <motion.button 
                  whileHover={{ x: 5 }}
                  className="w-full bg-[#1EADBD] text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-3 shadow-lg shadow-[#1EADBD]/20"
                >
                  Message on WhatsApp
                  <Send size={16} />
                </motion.button>
              </Link>
            </div>

            <div className="space-y-4 pl-4">
               <div className="flex items-start gap-4 text-sm text-slate-400">
                  <MapPin size={18} className="text-[#1EADBD] shrink-0" />
                  <span>Radiant Heights, Dombivli East, MH 421201</span>
               </div>
               <div className="flex items-center gap-4 text-sm text-slate-400">
                  <Phone size={18} className="text-[#1EADBD] shrink-0" />
                  <span className="font-bold text-white">+91 7400332377</span>
               </div>
            </div>
          </div>
        </div>

        {/* Final Copyright Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <p className="text-slate-500 text-xs">
              © 2026 Dermaveda Clinic.
            </p>
            <div className="flex gap-4">
               <span className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">Clinical Excellence</span>
               <span className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">Personalized Care</span>
            </div>
          </div>
          
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            className="group flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
          >
            Back to top
            <div className="p-3 bg-white/5 rounded-full group-hover:bg-[#1EADBD] transition-all">
              <ArrowUp size={16} />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;