"use client";

import { motion } from "framer-motion";
import { 
  MapPin, 
  TrendingUp, 
  Settings, 
  Tv, 
  Zap, 
  ShieldCheck,
  Smartphone
} from "lucide-react";

export default function BusinessSection() {
  const locations = [
    "Fuel Stations",
    "Malls & IT Parks",
    "Bike Wash",
    "Apartments",
    "Metro Hubs",
    "Cafes",
  ];

  return (
    <section id="business" className="py-24 md:py-32 bg-helmio-offwhite relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-helmio-cyan/5 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[80px] transform -translate-x-1/2 translate-y-1/3 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-helmio-cyan/10 text-helmio-cyan-dark font-black tracking-wider uppercase text-xs mb-6 rounded-full border border-helmio-cyan/20">
              <Zap size={14} className="text-helmio-cyan" />
              Franchise Opportunity
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-helmio-accent mb-6 leading-[1.1] tracking-tight">
              An ecosystem built for <br className="hidden md:block"/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-helmio-cyan-dark to-blue-600">passive scale.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              Not just a machine. A fully automated, self-sustaining revenue engine designed for high-footfall locations with zero daily operational headache.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Revenue & Financials (Spans 2 columns on desktop) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 bg-helmio-accent p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group shadow-2xl shadow-gray-200/50 border border-gray-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none"></div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-helmio-cyan/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-helmio-cyan mb-8 border border-white/10 group-hover:border-helmio-cyan/50 transition-colors">
                  <TrendingUp size={32} />
                </div>
                <h3 className="text-3xl lg:text-4xl font-black text-white mb-4">High ROI, Low Overhead</h3>
                <p className="text-gray-300 text-lg leading-relaxed max-w-xl font-medium">
                  Achieve break-even in 2-3 months at prime locations. With operational costs effectively running under ₹10 per cycle, your profit margins scale exponentially.
                </p>
              </div>
              
              <div className="mt-12 grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">Operation</p>
                  <p className="text-white text-xl font-bold flex items-center gap-2">
                    <ShieldCheck size={20} className="text-helmio-cyan" /> 100% Automated
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">Running Cost</p>
                  <p className="text-white text-xl font-bold flex items-center gap-2">
                    <Zap size={20} className="text-helmio-cyan" /> &lt; ₹10 / cycle
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Ad Display */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden group shadow-xl shadow-gray-200/40 border border-gray-100 flex flex-col items-center text-center hover:border-helmio-cyan/30 transition-colors"
          >
            <div className="w-20 h-20 bg-helmio-cyan/10 rounded-[1.5rem] flex items-center justify-center text-helmio-cyan-dark mb-8 group-hover:bg-helmio-cyan group-hover:text-white transition-all duration-300 group-hover:scale-110">
              <Tv size={40} />
            </div>
            <h3 className="text-2xl font-black text-helmio-accent mb-4">Built-in Billboard</h3>
            <p className="text-gray-600 font-medium leading-relaxed">
              Equipped with a crisp 19-inch HD display. Run your own promotions or sell prime ad space to local businesses while riders wait.
            </p>
            
            <div className="mt-auto pt-8 w-full">
               <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center justify-between text-sm font-bold text-gray-700 uppercase tracking-wider">
                 <span>Screen Size</span>
                 <span className="text-helmio-cyan-dark">19" HD Panel</span>
               </div>
            </div>
          </motion.div>

          {/* Card 3: Target Locations List */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/40 border border-gray-100 lg:col-span-1"
          >
            <h3 className="text-2xl font-black text-helmio-accent mb-8 flex items-center gap-3">
              <span className="bg-helmio-cyan/10 p-2.5 rounded-xl text-helmio-cyan-dark">
                <MapPin size={24} />
              </span>
              Prime Zones
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {locations.map((loc, i) => (
                <span 
                  key={i} 
                  className="px-4 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-sm font-bold border border-gray-200 shadow-sm cursor-default hover:border-helmio-cyan/50 hover:bg-helmio-cyan/5 transition-colors"
                >
                  {loc}
                </span>
              ))}
            </div>
            
             <p className="mt-8 text-sm text-gray-500 font-medium leading-relaxed">
               Any location with high rider density and 2 square feet of floor space is a perfect fit.
             </p>
          </motion.div>

          {/* Card 4: Operations & App */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 bg-[#fdfdfd] p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-gray-200/40 border border-gray-100 flex flex-col md:flex-row items-center gap-10 overflow-hidden relative"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            
            <div className="w-full md:w-3/5 relative z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-600 font-black tracking-wider uppercase text-xs mb-6 rounded-full">
                Zero Touch
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-helmio-accent mb-4">Hands-Free Management</h3>
              <p className="text-gray-600 font-medium leading-relaxed text-lg mb-8">
                The entire user journey is self-served. Customers scan a QR code, pay digitally, and the machine handles the rest. Setup is plug-and-play.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Guided plug & play onboarding",
                  "Minimal maintenance required",
                  "Remote troubleshooting support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-bold text-sm md:text-base">
                    <ShieldCheck size={20} className="text-helmio-cyan" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="w-full md:w-2/5 flex justify-center relative z-10">
              <div className="w-full aspect-square max-w-[240px] bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-helmio-cyan/5 rounded-full blur-[20px] scale-110"></div>
                <Smartphone size={80} className="text-helmio-accent" strokeWidth={1} />
                <div className="absolute bottom-10 right-10 bg-helmio-cyan text-white p-3 rounded-2xl shadow-lg border-2 border-white">
                  <Zap size={24} />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
