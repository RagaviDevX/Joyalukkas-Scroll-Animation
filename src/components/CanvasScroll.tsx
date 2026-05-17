"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function CanvasScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const totalFrames = 355;
  
  // To avoid re-requesting, keep images in memory
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    // Load images
    const loadImages = () => {
      let loaded = 0;
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        // Number format: 0001 to 0355
        const currentFrame = i.toString().padStart(4, "0");
        img.src = `/images/${currentFrame}.jpg`;
        
        img.onload = () => {
          loaded++;
          setImagesLoaded(loaded);
          if (loaded === 1) {
            // Draw first frame immediately
            renderFrame(0);
          }
        };
        imagesRef.current.push(img);
      }
    };

    const renderFrame = (index: number) => {
      if (!canvas || !context || !imagesRef.current[index]) return;
      
      const img = imagesRef.current[index];
      
      // Calculate aspect ratio to cover canvas
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Re-render current frame on resize based on scroll position
      const progress = ScrollTrigger.getById("canvas-scroll")?.progress || 0;
      const currentFrameIndex = Math.min(
        totalFrames - 1,
        Math.floor(progress * totalFrames)
      );
      renderFrame(currentFrameIndex);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    loadImages();

    // GSAP Scroll animation setup
    const frameObj = { frame: 0 };
    
    const trigger = gsap.to(frameObj, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        id: "canvas-scroll",
        trigger: containerRef.current,
        start: "top top",
        // The taller the end value, the slower/longer the scroll experience
        end: () => `+=${window.innerHeight * 8}`,
        scrub: 0.5, // Smooth scrubbing
        pin: true,
        onUpdate: () => renderFrame(Math.round(frameObj.frame)),
      },
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      trigger.kill();
      ScrollTrigger.getById("canvas-scroll")?.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-[#050505]">
      {/* Loading Overlay */}
      {imagesLoaded < 10 && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-[#D4AF37]">
          <div className="text-sm tracking-[0.3em] uppercase mb-4 font-serif">Initializing Experience</div>
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#F3E5AB] to-[#D4AF37]" 
              style={{ width: `${(imagesLoaded / 10) * 100}%` }}
            />
          </div>
        </div>
      )}
      
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block"
      />
      
      {/* Soft gradient overlay to blend canvas into dark sections */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505]" />
    </div>
  );
}
