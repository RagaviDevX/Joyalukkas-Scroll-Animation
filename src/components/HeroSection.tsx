"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center z-20 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        className="text-center"
      >
        <motion.p 
          initial={{ opacity: 0, letterSpacing: "0em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 2, ease: "easeOut", delay: 1 }}
          className="text-[#D4AF37] uppercase text-xs md:text-sm tracking-[0.5em] mb-6 font-sans font-light"
        >
          High Jewelry Collection
        </motion.p>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-white via-[#F8F9FA] to-[#aaaaaa] drop-shadow-2xl mb-8 tracking-wide">
          JOLUKAS
        </h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2 }}
          className="w-[1px] h-24 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto"
        />
      </motion.div>
    </section>
  );
}
