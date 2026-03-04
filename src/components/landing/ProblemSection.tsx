"use client";

import { motion } from "framer-motion";
import { BugOff, Droplets, ThermometerSun, AlertCircle } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: AlertCircle,
      title: "Itchy Scalp",
      desc: "Sweat and dirt buildup causes constant irritation while riding."
    },
    {
      icon: BugOff,
      title: "Unpleasant Odor",
      desc: "Bacteria multiplying in the dark, damp helmet interior."
    },
    {
      icon: Droplets,
      title: "Hair Fall & Acne",
      desc: "Clogged pores and poor hygiene leading to skin and hair issues."
    },
    {
      icon: ThermometerSun,
      title: "Urge to Wash Hair",
      desc: "Feeling unclean immediately after taking off the helmet."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-helmio-offwhite text-helmio-accent overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-helmio-cyan/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-helmio-cyan/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight"
          >
            Ever felt this after wearing a helmet?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gray-600 text-lg md:text-xl font-medium leading-relaxed"
          >
            If you've experienced any of these, you're not alone. Millions of riders deal with this every single day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
          {problems.map((prob, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-helmio-cyan/10 transition-all border border-gray-100 group flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-helmio-cyan/10 rounded-2xl flex items-center justify-center text-helmio-cyan-dark mb-8 group-hover:scale-110 group-hover:bg-helmio-cyan group-hover:text-white transition-all duration-300">
                <prob.icon size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{prob.title}</h3>
              <p className="text-gray-600 text-base leading-relaxed">{prob.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-gray-100 p-10 md:p-14 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-helmio-cyan/5 to-transparent"></div>
            <p className="relative z-10 text-xl md:text-2xl text-gray-700 italic mb-10 font-medium leading-relaxed">
              "You've tried washing pads, helmet sprays, inner caps. They help a little, but let's be honest—they're slow, inconvenient, and they don't really solve the problem."
            </p>
            <div className="relative z-10 inline-block bg-helmio-accent text-white font-bold px-10 py-5 rounded-full text-lg shadow-[0_10px_30px_rgba(15,23,42,0.3)] hover:bg-helmio-accent/90 hover:scale-105 transition-all cursor-pointer">
              There's a better way.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
