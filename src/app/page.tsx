import CanvasScroll from "@/components/CanvasScroll";
import HeroSection from "@/components/HeroSection";
import MarketingSection from "@/components/MarketingSection";
import Particles from "@/components/Particles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen">
      <Particles />
      
      {/* The Antigravity Scroll Engine - pinned background */}
      <div className="absolute top-0 left-0 w-full z-0">
        <CanvasScroll />
      </div>

      {/* Foreground Content overlaying the canvas */}
      <div className="relative z-10 w-full flex flex-col pointer-events-none">
        
        {/* Make content wrapper pointer-events-auto so we can interact with links if needed */}
        <div className="pointer-events-auto">
          <HeroSection />
          
          {/* Spacing to let the user enjoy the pure canvas animation before text appears */}
          <div className="h-[100vh]" />

          <MarketingSection 
            title="Timeless Luxury"
            subtitle="The Heritage"
            description="A curated selection of the world's most magnificent diamonds, set in meticulously crafted gold. Every piece tells a story of elegance that transcends generations."
            align="left"
          />

          <MarketingSection 
            title="Crafted With Perfection"
            subtitle="The Artistry"
            description="Our master artisans dedicate hundreds of hours to bring each design to life. Precision, passion, and an unwavering commitment to excellence define our creations."
            align="right"
          />

          <MarketingSection 
            title="Diamonds From Heaven"
            subtitle="The Sparkle"
            description="Ethically sourced, flawlessly cut. Experience the mesmerizing brilliance of diamonds that capture the light and the imagination, reflecting pure perfection."
            align="left"
          />

          <MarketingSection 
            title="Eternal Elegance"
            subtitle="The Legacy"
            description="More than jewelry—an heirloom. Designed for the modern royal, our collections celebrate life's most precious moments with breathtaking beauty."
            align="center"
          />
        </div>

        {/* Let the canvas scroll finish before showing footer */}
        <div className="h-[50vh]" />

      </div>

      {/* Footer needs to be at the bottom, pointer events active */}
      <div className="relative z-20 pointer-events-auto bg-[#050505]">
        <Footer />
      </div>
    </main>
  );
}
