"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Updated Branding Color: #1EADBD
  const themeTextColor = "text-[#1EADBD]";
  const themeBgColor = "bg-[#1EADBD]";
  const themeBorderColor = "border-[#1EADBD]";
  const themeShadowColor = "shadow-[#1EADBD]/20";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Skin Care', href: '/services/skin' },
    { name: 'Hair Care', href: '/services/hair' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="shrink-0 flex items-center cursor-pointer">
            <Link href="/">
              <Image 
                src="/logo.png" 
                alt="Dermaveda Logo"
                width={200} 
                height={60}
                className="h-14 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[15px] font-medium tracking-wide transition-all duration-200 ${
                  pathname === link.href 
                    ? `${themeTextColor} font-bold` 
                    : 'text-slate-600 hover:text-[#1EADBD]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="text-right leading-tight hidden xl:block border-r border-slate-200 pr-6">
              <p className={`text-[10px] font-bold uppercase tracking-wider ${themeTextColor}`}>Call Expert</p>
              <p className="text-slate-900 font-bold text-base">+91 7400332377</p>
            </div>
            <Link href="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${themeBgColor} text-white px-7 py-3 rounded-full text-sm font-bold tracking-wide shadow-lg ${themeShadowColor} transition-all uppercase`}
              >
                Appointment
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-900 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-10 space-y-6 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-2xl font-semibold ${pathname === link.href ? themeTextColor : 'text-slate-900'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-full bg-[#1EADBD]/10 ${themeTextColor}`}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Emergency Contact</p>
                    <p className="text-xl font-bold text-slate-900">+91 7400332377</p>
                  </div>
                </div>
                <Link href="/contact" className="w-full">
                  <button className={`${themeBgColor} text-white w-full py-4 rounded-2xl font-bold shadow-lg text-lg`}>
                    Book Appointment
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;