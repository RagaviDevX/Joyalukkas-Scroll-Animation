"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const particleCount = 40;
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "absolute w-1 h-1 bg-white rounded-full opacity-0";
      
      // Random properties
      const size = Math.random() * 3 + 1;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Some particles are golden
      if (Math.random() > 0.7) {
        particle.style.backgroundColor = "#D4AF37";
        particle.style.boxShadow = "0 0 10px #D4AF37, 0 0 20px #D4AF37";
      } else {
        particle.style.boxShadow = "0 0 8px #ffffff, 0 0 15px #ffffff";
      }

      container.appendChild(particle);

      // Animate with GSAP
      gsap.set(particle, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        z: Math.random() * 500,
      });

      gsap.to(particle, {
        y: `-=${Math.random() * 300 + 100}`,
        x: `+=${Math.random() * 100 - 50}`,
        opacity: Math.random() * 0.5 + 0.1,
        duration: Math.random() * 10 + 10,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    }

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden mix-blend-screen"
    />
  );
}
