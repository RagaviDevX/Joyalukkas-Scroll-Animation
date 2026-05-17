"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface MarketingSectionProps {
  title: string;
  subtitle: string;
  description: string;
  align?: "left" | "right" | "center";
}

export default function MarketingSection({ title, subtitle, description, align = "center" }: MarketingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current || !textRef.current) return;

    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 30%",
          scrub: 1,
        },
      }
    );
  }, []);

  let alignClass = "items-center text-center";
  if (align === "left") alignClass = "items-start text-left ml-[10vw]";
  if (align === "right") alignClass = "items-end text-right mr-[10vw]";

  return (
    <section ref={sectionRef} className="relative w-full h-[150vh] flex flex-col justify-center pointer-events-none z-20">
      <div ref={textRef} className={`flex flex-col ${alignClass} max-w-2xl px-6`}>
        <span className="text-[#D4AF37] tracking-[0.3em] text-xs uppercase mb-4 font-sans block">
          {subtitle}
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight drop-shadow-2xl">
          {title}
        </h2>
        <div className="glass p-8 rounded-2xl relative overflow-hidden group">
          {/* Subtle hover glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          <p className="text-[#cccccc] font-sans text-sm md:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
