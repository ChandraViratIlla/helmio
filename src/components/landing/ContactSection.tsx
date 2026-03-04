"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", phone: "", email: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-helmio-cyan/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 hidden md:block"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-white rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden"
        >
          {/* Left panel */}
          <div className="lg:w-5/12 bg-helmio-accent text-helmio-white p-10 md:p-14 lg:p-16 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-helmio-cyan/20 blur-[80px] rounded-full translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/10 blur-[80px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 mb-12">
              <h2 className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tight">Get in Touch</h2>
              <p className="text-gray-300 text-lg leading-relaxed font-medium">
                Have questions? Want to partner with us or install a Helmio pod at your location? We'd love to hear from you.
              </p>
            </div>
              
            <div className="space-y-10 relative z-10">
              <motion.div whileHover={{ x: 10 }} className="transition-transform">
                <p className="text-xs text-helmio-cyan font-black mb-2 uppercase tracking-widest">Email Us</p>
                <a href="mailto:helmiosupport@gmail.com" className="text-xl md:text-2xl font-bold hover:text-helmio-cyan transition-colors border-b-2 border-transparent hover:border-helmio-cyan pb-1 inline-block">
                  helmiosupport@gmail.com
                </a>
              </motion.div>
              
              <motion.div whileHover={{ x: 10 }} className="transition-transform">
                <p className="text-xs text-helmio-cyan font-black mb-2 uppercase tracking-widest">Call Us</p>
                <a href="tel:+917780482053" className="text-xl md:text-2xl font-bold hover:text-helmio-cyan transition-colors border-b-2 border-transparent hover:border-helmio-cyan pb-1 inline-block">
                  +91 77804 82053
                </a>
              </motion.div>

              <motion.div whileHover={{ x: 10 }} className="transition-transform">
                <p className="text-xs text-helmio-cyan font-black mb-2 uppercase tracking-widest">Instagram</p>
                <a href="https://instagram.com/helmio.in" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl font-bold hover:text-helmio-cyan transition-colors border-b-2 border-transparent hover:border-helmio-cyan pb-1 inline-block">
                  @helmio.in
                </a>
              </motion.div>
            </div>
          </div>
          
          {/* Right panel - Form */}
          <div className="lg:w-7/12 p-10 md:p-14 lg:p-16 bg-white">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
              >
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-100">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-4xl font-black text-helmio-accent tracking-tight">Message Sent!</h3>
                <p className="text-gray-600 text-xl font-medium">Thank you for reaching out. Our team will get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="name" className="text-sm font-bold text-helmio-accent uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-helmio-cyan/20 focus:border-helmio-cyan focus:bg-white transition-all text-gray-800 text-lg font-medium"
                      placeholder="John Doe"
                      suppressHydrationWarning
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="phone" className="text-sm font-bold text-helmio-accent uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-helmio-cyan/20 focus:border-helmio-cyan focus:bg-white transition-all text-gray-800 text-lg font-medium"
                      placeholder="+91 98765 43210"
                      suppressHydrationWarning
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label htmlFor="email" className="text-sm font-bold text-helmio-accent uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-helmio-cyan/20 focus:border-helmio-cyan focus:bg-white transition-all text-gray-800 text-lg font-medium"
                    placeholder="john@example.com"
                    suppressHydrationWarning
                  />
                </div>
                
                <div className="space-y-3">
                  <label htmlFor="message" className="text-sm font-bold text-helmio-accent uppercase tracking-wider">How can we help you?</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-helmio-cyan/20 focus:border-helmio-cyan focus:bg-white transition-all text-gray-800 text-lg font-medium resize-none"
                    placeholder="Tell us about your location or inquiry..."
                    suppressHydrationWarning
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-helmio-accent text-white font-black text-xl py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-helmio-accent/90 hover:scale-[1.02] transition-all focus:outline-none focus:ring-8 focus:ring-helmio-accent/20 disabled:opacity-70 disabled:hover:scale-100 shadow-[0_20px_40px_rgba(15,23,42,0.2)]"
                  suppressHydrationWarning
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-3">
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      Send Message
                      <Send size={24} />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
