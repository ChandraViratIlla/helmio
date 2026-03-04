import Link from "next/link";
import { ShieldCheck, Mail, Phone, Instagram, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-helmio-accent text-helmio-white pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-helmio-cyan text-helmio-white p-2 rounded-xl">
                <ShieldCheck size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black tracking-tight text-helmio-white">
                HELMIO
              </span>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Clean Helmet. Safer Ride. Experience medical-grade helmet sanitizing technology.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/helmio.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-helmio-cyan hover:text-helmio-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/917780482053"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-helmio-cyan hover:text-helmio-white transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-helmio-cyan">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="text-gray-300 hover:text-helmio-white transition-colors">
                  How it Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Business & Support */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-helmio-cyan">Partner With Us</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/#business" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Business Opportunity
                </Link>
              </li>
              <li>
                <Link href="/#locations" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="text-gray-300 hover:text-helmio-white transition-colors">
                  Revenue Calculator
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-gray-300 hover:text-helmio-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-helmio-cyan">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-helmio-cyan mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-300 leading-relaxed">
                  Site No 02 Katha No, 347/347 Cha, Kadugodi, Bangalore South, Karnataka, India, 560067
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-helmio-cyan flex-shrink-0" size={20} />
                <a href="tel:+917780482053" className="text-gray-300 hover:text-helmio-white transition-colors">
                  +91 77804 82053
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-helmio-cyan flex-shrink-0" size={20} />
                <a href="mailto:helmiosupport@gmail.com" className="text-gray-300 hover:text-helmio-white transition-colors">
                  helmiosupport@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Helmio Technologies Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/privacy" className="hover:text-helmio-cyan transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-helmio-cyan transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
