"use client";

import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#050505] text-white py-20 px-6 border-t border-[#D4AF37]/20 z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-serif text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#F3E5AB] to-[#D4AF37] mb-6">
            JOLUKAS
          </h2>
          <p className="text-[#aaaaaa] font-sans text-sm max-w-sm mb-8 leading-relaxed">
            The epitome of luxury and elegance. Crafted for generations, designed for eternity. Experience the finest high jewelry in the world.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#D4AF37] hover:text-white transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="text-[#D4AF37] hover:text-white transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="text-[#D4AF37] hover:text-white transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="text-[#D4AF37] hover:text-white transition-colors duration-300">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-6">Collections</h4>
          <ul className="space-y-4 text-sm text-[#aaaaaa]">
            <li><a href="#" className="hover:text-white transition-colors">High Jewelry</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Bridal Collection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Watches</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gifts</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-6">Maison</h4>
          <ul className="space-y-4 text-sm text-[#aaaaaa]">
            <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Boutiques</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Client Services</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-[#666666] font-sans">
        <p>&copy; {new Date().getFullYear()} JOLUKAS. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
