"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldCheck, Sparkles, Wind, MessageCircle } from "lucide-react";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section className="relative min-h-[95vh] flex items-center pt-28 pb-32 overflow-hidden bg-helmio-accent">
      {/* Background Image Setup - Exact Front-View Sleek Helmet */}
      <motion.div 
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-helmio-accent"
      >
        <img 
          src="/hero-helmet-bg.png"
          alt="Premium Front-Facing Motorcycle Helmet"
          className="w-full h-full object-cover object-center opacity-[0.85]"
        />
        {/* Very subtle gradient just to ensure the white text pops without destroying the image black levels */}
        <div className="absolute inset-0 bg-gradient-to-t from-helmio-accent via-helmio-accent/40 to-transparent"></div>
        
        {/* Futuristic glowing dust/particles effect layer matching the 30% Cyan palette */}
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(#19e6e6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </motion.div>

      {/* Main Content using strictly 60% White text, 30% Cyan accents, 10% dark contrast */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Empty spacer if needed */}
          <motion.div variants={itemVariants} className="mb-4 flex justify-center"></motion.div>

          {/* Original Pitching Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter mb-8 leading-[1.1] text-helmio-white drop-shadow-2xl relative z-10"
          >
            Helmet Sanitizing <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-helmio-cyan via-blue-300 to-helmio-cyan drop-shadow-none">
              Made Simple
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-helmio-offwhite mb-12 max-w-3xl mx-auto text-balance leading-relaxed font-medium relative z-10 drop-shadow-lg"
          >
            Experience the ultimate clean. 99.9% pathogen elimination in just 4 minutes. Chemical-free, safe, and ready to ride.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 relative z-10"
          >
            <Link
              href="/#contact"
              className="w-full sm:w-auto px-8 py-4 bg-helmio-cyan text-helmio-accent rounded-2xl font-black text-lg hover:bg-helmio-white hover:text-helmio-accent transition-all duration-300 shadow-[0_10px_30px_rgba(25,230,230,0.3)] flex items-center justify-center gap-2 group border border-transparent"
            >
              Partner With Us
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Link>
            <Link
              href="/#how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-helmio-white/10 backdrop-blur-md text-helmio-white border border-helmio-white/20 rounded-2xl font-bold text-lg hover:bg-helmio-white/20 transition-all duration-300 flex items-center justify-center gap-2"
            >
              See How It Works
            </Link>
          </motion.div>

          {/* Stats Bar at Bottom */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-helmio-white/10 relative z-10"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-helmio-cyan/50 to-transparent blur-[2px]"></div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-helmio-white/5 backdrop-blur-sm rounded-2xl border border-helmio-white/10 flex items-center justify-center text-helmio-cyan mb-2 shadow-lg group hover:bg-helmio-cyan transition-colors">
                <ShieldCheck size={28} className="group-hover:text-helmio-accent transition-colors" />
              </div>
              <span className="font-black text-helmio-white text-xl md:text-2xl tracking-wide">99.9%</span>
              <span className="text-sm font-medium text-helmio-white/70">Pathogen Elimination</span>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-helmio-white/5 backdrop-blur-sm rounded-2xl border border-helmio-white/10 flex items-center justify-center text-helmio-cyan mb-2 shadow-lg group hover:bg-helmio-cyan transition-colors">
                <Wind size={28} className="group-hover:text-helmio-accent transition-colors" />
              </div>
              <span className="font-black text-helmio-white text-xl md:text-2xl tracking-wide">4 min</span>
              <span className="text-sm font-medium text-helmio-white/70">Sanitization Time</span>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-helmio-white/5 backdrop-blur-sm rounded-2xl border border-helmio-white/10 flex items-center justify-center text-helmio-cyan mb-2 shadow-lg group hover:bg-helmio-cyan transition-colors">
                <Sparkles size={28} className="group-hover:text-helmio-accent transition-colors" />
              </div>
              <span className="font-black text-helmio-white text-xl md:text-2xl tracking-wide">100%</span>
              <span className="text-sm font-medium text-helmio-white/70">Chemical-Free</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* 30% Cyan WhatsApp Button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-50 bg-helmio-cyan text-helmio-accent px-5 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_15px_rgba(25,230,230,0.3)] border border-helmio-cyan/50"
      >
        <MessageCircle size={20} className="text-helmio-accent" />
        <span className="hidden md:inline">Chat with us on WhatsApp</span>
      </motion.a>
    </section>
  );
}
