"use client";

import { motion } from "framer-motion";
import { CloudRain, Sun, Zap, Wind, Flame } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      icon: CloudRain,
      title: "Steam Cleaning",
      desc: "High-temperature steam penetrates deep into every surface, loosening dirt, sweat, and bacteria that accumulate over time."
    },
    {
      num: "02",
      icon: Zap,
      title: "UV Sterilization",
      desc: "Medical-grade UV-C light eliminates 99.9% of pathogens, viruses, and bacteria without any chemicals."
    },
    {
      num: "03",
      icon: Wind,
      title: "Fog Disinfection",
      desc: "Controlled fog reaches every corner and crevice, ensuring complete coverage where hands can't reach."
    },
    {
      num: "04",
      icon: Wind,
      title: "Engineered Airflow",
      desc: "Precision-engineered airflow removes moisture and contaminants, preparing your helmet for the final step."
    },
    {
      num: "05",
      icon: Flame,
      title: "Thermal Drying",
      desc: "Controlled thermal drying leaves your helmet fresh, dry, and ready to wear—no waiting required."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="inline-block px-4 py-2 bg-helmio-cyan/10 text-helmio-cyan-dark font-bold tracking-wider uppercase text-sm mb-6 rounded-full"
          >
            The Process
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-helmio-accent mb-8 tracking-tight"
          >
            How Helmio Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 font-medium"
          >
            A 5-step engineered process for complete sanitization. Designed to sanitize what hands can't reach.
          </motion.p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-helmio-cyan/20 via-helmio-cyan to-helmio-cyan/20 md:-translate-x-1/2 hidden md:block"
          ></motion.div>

          <div className="space-y-16 md:space-y-28">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-150px" }}
                  transition={{ duration: 0.7, type: "spring", stiffness: 50 }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Side */}
                  <div className={`w-full md:w-1/2 flex flex-col ${isEven ? "md:items-start md:text-left" : "md:items-end md:text-right"}`}>
                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-gray-200/40 border border-gray-100 hover:border-helmio-cyan/30 hover:shadow-helmio-cyan/10 transition-all duration-300 relative group w-full">
                      <div className={`absolute top-8 ${isEven ? "right-8" : "left-8 md:right-8 md:left-auto"} text-6xl md:text-8xl font-black text-gray-50 opacity-50 group-hover:text-helmio-cyan/10 transition-colors pointer-events-none`}>
                        {step.num}
                      </div>
                      <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-helmio-cyan to-blue-500 rounded-3xl flex items-center justify-center text-white mb-6 md:mb-8 shadow-lg shadow-helmio-cyan/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${isEven ? "ml-0" : "ml-0 md:ml-auto"}`}>
                        <step.icon size={36} />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-helmio-accent mb-4 md:mb-6">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="hidden md:flex w-20 h-20 bg-white border-[6px] border-helmio-cyan rounded-full z-10 items-center justify-center shadow-[0_0_20px_rgba(25,230,230,0.4)] bg-clip-padding"
                  >
                    <span className="font-black text-2xl text-helmio-accent">{step.num}</span>
                  </motion.div>

                  {/* Empty Side for layout */}
                  <div className="hidden md:block w-full md:w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
