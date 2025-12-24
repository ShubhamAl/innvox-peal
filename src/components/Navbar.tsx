"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Tech", href: "#tech" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="container mx-auto px-6">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative flex items-center justify-between transition-all duration-500 rounded-2xl ${
            scrolled 
              ? "bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/5 px-6 py-3 shadow-2xl" 
              : "bg-transparent px-2 py-2 border-transparent"
          }`}
        >
          {/* Logo Section - Professional & Clean */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-white">
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-400 to-white" />
              <div className="absolute inset-0 flex items-center justify-center text-black font-black text-xl tracking-tighter">
                I
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-white leading-none uppercase">
                Innovox
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-500 leading-none mt-1 uppercase">
                Solutions
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors group"
              >
                {item.label}
                <span className="absolute bottom-0 left-4 right-4 h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
            ))}
          </div>

          {/* Right: CTA Button - High Contrast Professional */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#contact"
              className="group relative flex items-center gap-2 overflow-hidden rounded-lg bg-white px-6 py-2.5 text-[11px] font-black uppercase tracking-widest text-black transition-all hover:bg-zinc-200 active:scale-95"
            >
              Contact Us
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay - Professional Fullscreen or Sidebar */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[-1] bg-black/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-bold tracking-tighter text-white hover:text-zinc-400"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-8 rounded-full border border-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
              >
                Inquire Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}