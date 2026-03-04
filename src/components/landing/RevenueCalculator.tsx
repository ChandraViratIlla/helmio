"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IndianRupee, Sparkles } from "lucide-react";

export default function RevenueCalculator() {
  const [helmetsPerDay, setHelmetsPerDay] = useState<number>(50);
  const costPerHelmet = 50; // ₹50
  
  const dailyRevenue = helmetsPerDay * costPerHelmet;
  const monthlyRevenue = dailyRevenue * 30;

  return (
    <section id="calculator" className="py-24 md:py-32 bg-helmio-accent text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-helmio-cyan/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.6 }}
          >
            <div className="inline-flex justify-center items-center gap-2 mb-6 text-helmio-cyan font-bold tracking-wider uppercase text-sm">
              <Sparkles size={16} /> Data-Driven ROi
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight drop-shadow-lg">
              Calculate Your Revenue
            </h2>
            <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto text-balance">
              See exactly how much you can earn with a Helmio pod at your location in just 30 days. No hidden math.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto bg-white/5 backdrop-blur-[40px] border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20">
            
            {/* Left side: Controls */}
            <div className="flex flex-col justify-center space-y-12">
              <div>
                <label className="text-2xl font-black mb-6 flex items-baseline justify-between">
                  <span className="text-gray-100">Helmets per day</span>
                  <div className="bg-helmio-cyan/20 text-helmio-cyan px-4 py-1 rounded-xl border border-helmio-cyan/30 text-3xl font-black">
                    {helmetsPerDay}
                  </div>
                </label>
                
                <div className="relative pt-6 pb-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    value={helmetsPerDay}
                    onChange={(e) => setHelmetsPerDay(Number(e.target.value))}
                    className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer absolute z-20 outline-none"
                    style={{
                      background: `linear-gradient(to right, #19e6e6 0%, #19e6e6 ${helmetsPerDay}%, rgba(255,255,255,0.1) ${helmetsPerDay}%, rgba(255,255,255,0.1) 100%)`
                    }}
                  />
                  {/* Custom thumb styles using global css or tailwind arbitary variants are complex, applying inline custom style to input via style background above helps, but we also need a nice thumb. 
                      Since we use tailwind, we can use arbitrary variants for thumb over input. */}
                  <style jsx>{`
                    input[type='range']::-webkit-slider-thumb {
                      appearance: none;
                      width: 24px;
                      height: 24px;
                      border-radius: 50%;
                      background: #ffffff;
                      border: 4px solid #19e6e6;
                      box-shadow: 0 0 15px rgba(25, 230, 230, 0.5);
                      cursor: pointer;
                      transition: transform 0.1s;
                    }
                    input[type='range']::-webkit-slider-thumb:hover {
                      transform: scale(1.2);
                    }
                    input[type='range']::-moz-range-thumb {
                      width: 24px;
                      height: 24px;
                      border-radius: 50%;
                      background: #ffffff;
                      border: 4px solid #19e6e6;
                      box-shadow: 0 0 15px rgba(25, 230, 230, 0.5);
                      cursor: pointer;
                      transition: transform 0.1s;
                    }
                    input[type='range']::-moz-range-thumb:hover {
                      transform: scale(1.2);
                    }
                  `}</style>
                </div>
                
                <div className="flex justify-between mt-4 text-sm text-gray-400 font-bold uppercase tracking-wider">
                  <span>1 helmet</span>
                  <span>100 helmets</span>
                </div>
              </div>

              <div className="bg-helmio-accent/50 p-8 rounded-[2rem] border border-white/10 flex justify-between items-center group hover:bg-white/5 transition-colors">
                <div>
                  <p className="text-sm font-bold text-gray-400 mb-1 uppercase tracking-wider">Per Sanitization Cycle</p>
                  <p className="text-gray-200">Fixed rate</p>
                </div>
                <div className="text-4xl font-black text-white flex items-center group-hover:text-helmio-cyan transition-colors">
                  <IndianRupee size={32} className="mr-1 text-helmio-cyan" /> {costPerHelmet}
                </div>
              </div>
            </div>

            {/* Right side: Results */}
            <div className="bg-gradient-to-br from-[#19e6e6] via-[#14b8b8] to-blue-600 rounded-[2.5rem] p-10 md:p-14 flex flex-col justify-center shadow-[0_20px_50px_rgba(25,230,230,0.25)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-white/30 transition-colors duration-700"></div>
              
              <div className="relative z-10 mb-12">
                <p className="text-cyan-50 font-bold text-xl mb-4 tracking-wide">Monthly Revenue Potential</p>
                <div className="text-6xl md:text-7xl lg:text-8xl font-black text-white flex items-center drop-shadow-xl tracking-tighter">
                  <IndianRupee size={50} className="mr-1 md:w-16 md:h-16" strokeWidth={3} />
                  <motion.span
                    key={monthlyRevenue}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    {monthlyRevenue.toLocaleString('en-IN')}
                  </motion.span>
                </div>
                <p className="text-cyan-100 font-medium text-base mt-4 bg-black/10 inline-block px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                  Based on {helmetsPerDay} helmets/day × 30 days
                </p>
              </div>

              <div className="relative z-10 mt-auto pt-10 border-t border-white/20">
                <p className="text-cyan-50 font-bold text-sm uppercase tracking-wider mb-2">Daily Revenue</p>
                <p className="text-4xl md:text-5xl font-black text-white flex items-center drop-shadow-md">
                  <IndianRupee size={32} className="mr-1" strokeWidth={3} />
                  {dailyRevenue.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
