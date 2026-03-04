"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is it safe for helmets & skin?",
      a: "Yes, completely safe. Helmio uses medical-grade UV-C and high-temperature steam without any harsh chemicals. It eliminates bacteria that causes skin issues, making it much safer and healthier for your scalp and skin."
    },
    {
      q: "How long does it take?",
      a: "The entire 5-step sanitization process takes exactly 4 minutes. It's fully automated—just place your helmet, scan to pay, and it will be ready before you finish checking your phone."
    },
    {
      q: "Is it chemical-free?",
      a: "100% chemical-free. We rely entirely on the natural disinfecting power of UV-C light, steam, and controlled thermal environments. There is absolutely zero chemical residue left on your helmet."
    },
    {
      q: "Can it be used daily?",
      a: "Absolutely. Since the process is dry, chemical-free, and gentle on helmet interiors, you can sanitize your helmet every single day without causing any wear and tear to the padding or shell."
    },
    {
      q: "What helmets are supported?",
      a: "Helmio pods are designed to accommodate all standard motorcycle helmets including full-face, half-face, modular, and off-road motocross helmets."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-helmio-offwhite border-t border-gray-100 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-helmio-cyan/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex justify-center items-center gap-2 mb-6 text-helmio-cyan-dark font-bold tracking-wider uppercase text-sm bg-helmio-cyan/10 px-4 py-2 rounded-full">
              <HelpCircle size={16} /> Queries
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-helmio-accent mb-6 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium">
              Got questions about how Helmio works? We've got answers.
            </p>
          </motion.div>
        </div>

        <div className="space-y-4 md:space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-white rounded-2xl md:rounded-[1.5rem] border transition-all duration-300 ${
                openIndex === index ? "border-helmio-cyan bg-white shadow-xl shadow-helmio-cyan/5" : "border-gray-200 hover:border-helmio-cyan/30 hover:shadow-lg"
              }`}
            >
              <button
                className="w-full text-left px-6 md:px-10 py-6 md:py-8 flex justify-between items-center focus:outline-none group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                suppressHydrationWarning
              >
                <span className={`font-bold text-lg md:text-xl pr-8 transition-colors ${openIndex === index ? "text-helmio-cyan-dark" : "text-helmio-accent group-hover:text-helmio-cyan-dark"}`}>
                  {faq.q}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${openIndex === index ? "bg-helmio-cyan border border-helmio-cyan" : "bg-gray-50 border border-gray-200 group-hover:bg-helmio-cyan/10 group-hover:border-helmio-cyan/30"}`}>
                  <ChevronDown
                    className={`transition-transform duration-500 ${
                      openIndex === index ? "rotate-180 text-white" : "text-gray-400 group-hover:text-helmio-cyan-dark"
                    }`}
                    size={20}
                    strokeWidth={3}
                  />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:px-10 pb-6 md:pb-8 text-gray-600 text-lg font-medium leading-relaxed border-t border-gray-100 pt-6">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
