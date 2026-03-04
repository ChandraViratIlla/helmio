"use client";

import { motion } from "framer-motion";
import { Shield, Microscope, Leaf, CheckCircle2 } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Medical-Grade UV-C",
      desc: "Hospital-standard sterilization technology proven to eliminate pathogens."
    },
    {
      icon: Microscope,
      title: "Lab-Tested Process",
      desc: "Rigorously tested and validated for safety and effectiveness."
    },
    {
      icon: Leaf,
      title: "Chemical-Free",
      desc: "No harsh chemicals, no residue, just clean and fresh helmets."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-helmio-offwhite border-y border-gray-100 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-helmio-cyan/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-helmio-accent mb-6 tracking-tight"
          >
            Trusted Technology
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 font-medium"
          >
            Helmio uses advanced, science-backed methods to ensure your helmet is perfectly sanitized every single time.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl shadow-gray-200/50 flex flex-col items-center text-center border border-gray-100 group transition-all"
            >
              <div className="w-20 h-20 bg-helmio-cyan/10 text-helmio-cyan-dark rounded-[1.5rem] flex items-center justify-center mb-8 group-hover:bg-helmio-cyan group-hover:text-white group-hover:scale-110 transition-all duration-300">
                <feature.icon size={40} />
              </div>
              <h3 className="text-2xl font-bold text-helmio-accent mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="mt-24 max-w-5xl mx-auto bg-helmio-accent text-helmio-white p-10 md:p-16 rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-[0_20px_50px_rgba(15,23,42,0.2)]"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-helmio-cyan/20 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
          
          <div className="relative z-10 md:w-2/3">
            <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight">The Helmio Experience</h3>
            <ul className="space-y-5">
              {[
                "Place helmet in the pod",
                "Quick QR code payment",
                "Relax for 4 minutes",
                "Fresh helmet, safer ride"
              ].map((step, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex items-center gap-4 group"
                >
                  <div className="bg-helmio-cyan/20 rounded-full p-1 group-hover:bg-helmio-cyan transition-colors duration-300">
                    <CheckCircle2 className="text-helmio-cyan group-hover:text-helmio-accent transition-colors duration-300" size={24} />
                  </div>
                  <span className="text-gray-200 text-lg font-medium">{step}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="relative z-10 w-full md:w-1/3 flex justify-center border-t md:border-t-0 md:border-l border-white/20 pt-10 md:pt-0 md:pl-12">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-center bg-white/5 p-8 rounded-3xl backdrop-blur-sm border border-white/10"
            >
              <span className="block text-5xl mb-4 transform hover:rotate-12 transition-transform">🎁</span>
              <p className="font-black text-2xl text-helmio-cyan mb-2">Bonus Offer</p>
              <p className="text-base text-gray-300 leading-relaxed font-medium">FREE anti-fog visor wipe with every sanitization!</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
