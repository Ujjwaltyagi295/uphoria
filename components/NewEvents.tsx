"use client"
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import {
  BookOpenText,
  Camera,
  Drama,
  Footprints,
  Gamepad2,
  LucideIcon,
  Music4,
  Palette,
  Shirt,
  Telescope,
} from "lucide-react";
import { CATEGORIES as BASE_CATEGORIES, Category } from "@/utils/eventsData";

type CategoryWithIcon = Category & { icon: LucideIcon };
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  music: Music4,
  art: Palette,
  dance: Footprints,
  fashion: Shirt,
  drama: Drama,
  gaming: Gamepad2,
  literary: BookOpenText,
  photography: Camera,
  astronomy: Telescope,
};

const CATEGORIES: CategoryWithIcon[] = BASE_CATEGORIES.map((category) => ({
  ...category,
  icon: CATEGORY_ICONS[category.slug] ?? Music4,
}));

export const EventCard = ({ category }: { category: CategoryWithIcon }) => {
  const IconComponent = category.icon;

  return (
    <Link
      href={`/events/${category.slug}`}
      className="group block relative flex-shrink-0 w-[300px] h-[450px] cursor-pointer rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <div className="absolute inset-0 border border-white/10 transition-colors duration-500 group-hover:bg-white group-hover:border-transparent z-0" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-white transition-all duration-500 group-hover:text-rose-600 opacity-90 group-hover:scale-110 group-hover:opacity-100">
          <IconComponent size={180} strokeWidth={0.8} />
        </div>
      </div>

      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <span className="text-xl font-serif italic text-zinc-500 transition-colors duration-500 group-hover:text-rose-400/60">
            0{category.id}
          </span>
          <div className="w-10 h-10 flex items-center justify-center">
            <Heart
              className="text-white transition-all duration-500 group-hover:text-rose-600 group-hover:fill-rose-600"
              size={24}
              strokeWidth={1.5}
            />
          </div>
        </div>

        <div>
          <div className="w-8 h-[2px] bg-white mb-6 transition-colors duration-500 group-hover:bg-rose-600" />

          <h3 className="text-4xl font-bold text-white mb-2 tracking-tight transition-colors duration-500 group-hover:text-rose-950">
            {category.name}
          </h3>

          <div className="overflow-hidden transition-all duration-500 max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100">
            <p className="text-base text-zinc-600 font-medium leading-relaxed pt-2">
              {category.description}
            </p>
          </div>

          <div className="flex items-center gap-2 mt-4 opacity-0 transform translate-y-4 transition-all duration-500 delay-75 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="text-sm font-semibold uppercase tracking-widest text-rose-600">Explore</span>
            <ArrowUpRight className="text-rose-600 w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const EventCarousel = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
    }
    return () => container?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 340; 
    const currentScroll = scrollContainerRef.current.scrollLeft;
    const targetScroll = direction === 'left' 
      ? currentScroll - scrollAmount 
      : currentScroll + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <div className="w-full relative mt-[15rem] scroll-mt-[120px] md:scroll-mt-[200px]">
      {/* Header with Love Theme */}
      <div className="flex items-end justify-between px-4 mb-12 md:px-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-5xl font-bold text-white tracking-tighter">Discover</h2>
            {/* Decorative Static Heart */}
            <Heart className="text-rose-600 fill-rose-600 animate-pulse" size={32} />
            <h2 className="text-5xl font-bold text-white tracking-tighter">Experiences</h2>
          </div>
           <p className="text-zinc-400 text-lg max-w-md font-light">
             Curated moments to celebrate <span className="text-rose-400 font-serif italic">love & connection</span>.
           </p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="hidden md:flex gap-4">
          <button
            onClick={() => scroll('left')}
            disabled={!showLeftArrow}
            className={`group p-4 rounded-full border border-white/10 bg-black transition-all duration-300 ${
              !showLeftArrow ? 'opacity-30 cursor-not-allowed' : 'hover:bg-rose-600 hover:border-rose-600 opacity-100'
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft className="text-white" size={24} />
          </button>
          
          <button
            onClick={() => scroll('right')}
            disabled={!showRightArrow}
            className={`group p-4 rounded-full border border-white/10 bg-black transition-all duration-300 ${
              !showRightArrow ? 'opacity-30 cursor-not-allowed' : 'hover:bg-rose-600 hover:border-rose-600 opacity-100'
            }`}
            aria-label="Scroll right"
          >
             <ChevronRight className="text-white" size={24} />
          </button>
        </div>
      </div>

      {/* The Carousel Track */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-8 overflow-x-auto px-4 md:px-8 pb-12 pt-4 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {CATEGORIES.map((category) => (
          <div key={category.id} className="snap-start">
            <EventCard category={category} />
          </div>
        ))}
        
        <div className="w-8 flex-shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
};
