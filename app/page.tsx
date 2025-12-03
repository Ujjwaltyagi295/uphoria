
import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { Footer } from "@/components/Footer";
import MarqueeSpotlight from "@/components/marquee";
import ScrollImageAnim from "@/components/ScrollImageAnim";
import { CategoryCarousel } from "@/components/CategoryCarousel";
import SecondSection from "@/components/SecondSection";
import { EventCarousel } from "@/components/NewEvents";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black">
     
      
      <main className="relative">
        <Hero />
        
        <SecondSection />
        
        <div className="relative">
          <ScrollImageAnim />
        </div>
        <div className="relative bg-black">
          <MarqueeSpotlight />
          <EventCarousel />
          <Timeline />
        </div>
      </main>

      <Footer />
    </div>
  );
}