"use client"
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

import { 
  Music4,       
  Palette,      
  Footprints,  
  Shirt,        
  Drama,        
  Gamepad2,     
  BookOpenText, 
  Camera,       
  Telescope     
} from 'lucide-react';

import { ArrowUpRight, LucideIcon } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: LucideIcon;
  description: string;
}

export const EventCard = ({ category }: { category: Category }) => {
  const IconComponent = category.icon;

  return (
    <div className="group relative flex-shrink-0 w-[300px] h-[450px] cursor-pointer rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 bg-black">
      
      {/* 1. BACKGROUND & HOVER EFFECT */}
      {/* Default: Black. Hover: White background. */}
      <div className="absolute inset-0 border border-white/10 transition-colors duration-500 group-hover:bg-white group-hover:border-transparent z-0">
        
        {/* 2. THE GIANT CENTRAL ICON */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Default: White. Hover: Deep Rose Red (The "Love" Accent) */}
          <div className="text-white transition-all duration-500 group-hover:text-rose-600 opacity-90 group-hover:scale-110 group-hover:opacity-100">
            <IconComponent size={180} strokeWidth={0.8} />
          </div>
        </div>
      </div>

      {/* 3. CONTENT OVERLAY */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 pointer-events-none">
        
        {/* Top: Header with Heart Accent */}
        <div className="flex justify-between items-start">
          {/* Serif Font for the number adds a "Classy/Editorial" touch */}
          <span className="text-xl font-serif italic text-zinc-500 transition-colors duration-500 group-hover:text-rose-400/60">
            0{category.id}
          </span>

          {/* THE LOVE ELEMENT: A Heart that fills on hover */}
          <div className="w-10 h-10 flex items-center justify-center">
            <Heart 
              className="text-white transition-all duration-500 group-hover:text-rose-600 group-hover:fill-rose-600" 
              size={24} 
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* Bottom: Title & Desc */}
        <div>
           {/* Visual Separator: White -> Rose */}
          <div className="w-8 h-[2px] bg-white mb-6 transition-colors duration-500 group-hover:bg-rose-600" />
          
          {/* Title */}
          <h3 className="text-4xl font-bold text-white mb-2 tracking-tight transition-colors duration-500 group-hover:text-rose-950">
            {category.name}
          </h3>
          
          {/* Description */}
          <div className="overflow-hidden transition-all duration-500 max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100">
            <p className="text-base text-zinc-600 font-medium leading-relaxed pt-2">
              {category.description}
            </p>
          </div>
          
          {/* "View Dates" Link that appears on hover */}
          <div className="flex items-center gap-2 mt-4 opacity-0 transform translate-y-4 transition-all duration-500 delay-75 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="text-sm font-semibold uppercase tracking-widest text-rose-600">Explore</span>
            <ArrowUpRight className="text-rose-600 w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const CATEGORIES = [
  { id: '1', name: 'Music', slug: 'music', icon: Music4, description: 'Romantic gigs and acoustic nights.' },
  { id: '2', name: 'Art', slug: 'art', icon: Palette, description: 'Couples workshops and gallery walks.' },
  { id: '3', name: 'Dance', slug: 'dance', icon: Footprints, description: 'Salsa nights and ballroom dancing.' },
  { id: '4', name: 'Fashion', slug: 'fashion', icon: Shirt, description: 'Style events for the power couple.' },
  { id: '5', name: 'Drama', slug: 'drama', icon: Drama, description: 'Theater dates and opera nights.' },
  { id: '6', name: 'Gaming', slug: 'gaming', icon: Gamepad2, description: 'Co-op challenges and arcade dates.' },
  { id: '7', name: 'Literary', slug: 'literary', icon: BookOpenText, description: 'Poetry readings and book launches.' },
  { id: '8', name: 'Photography', slug: 'photography', icon: Camera, description: 'Capture memories together.' },
  { id: '9', name: 'Astronomy', slug: 'astronomy', icon: Telescope, description: 'Stargazing under the night sky.' }
];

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
    <div className="w-full relative mt-[15rem]">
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