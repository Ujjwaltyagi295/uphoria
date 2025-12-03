"use client"
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { CategoryCard } from './CardCategory';
import { 
  Music, 
  Palette, 
  Move, 
  Scissors, 
  Drama, 
  Gamepad2, 
  BookOpen, 
  Camera, 
  Telescope 
} from 'lucide-react';

export const CATEGORIES = [
  {
    id: '1',
    name: 'Music',
    slug: 'music',
    icon: Music,
    imageSeed: 'upho1',
    description: 'Live performances, gigs, and festivals.'
  },
  {
    id: '2',
    name: 'Art',
    slug: 'art',
    icon: Palette,
    imageSeed: 'upho2',
    description: 'Exhibitions, galleries, and workshops.'
  },
  {
    id: '3',
    name: 'Dance',
    slug: 'dance',
    icon: Move,
    imageSeed: 'upho3',
    description: 'Ballet, contemporary, and street dance.'
  },
  {
    id: '4',
    name: 'Fashion',
    slug: 'fashion',
    icon: Scissors,
    imageSeed: 'upho4',
    description: 'Runway shows, pop-ups, and trends.'
  },
  {
    id: '5',
    name: 'Drama',
    slug: 'drama',
    icon: Drama,
    imageSeed: 'upho5',
    description: 'Theater productions, plays, and improv.'
  },
  {
    id: '6',
    name: 'Gaming',
    slug: 'gaming',
    icon: Gamepad2,
    imageSeed: 'upho6',
    description: 'Esports, conventions, and LAN parties.'
  },
  {
    id: '7',
    name: 'Literary',
    slug: 'literary',
    icon: BookOpen,
    imageSeed: 'upho7',
    description: 'Book clubs, readings, and poetry slams.'
  },
  {
    id: '8',
    name: 'Photography',
    slug: 'photography',
    icon: Camera,
    imageSeed: 'upho8',
    description: 'Photo walks, exhibitions, and classes.'
  },
  {
    id: '9',
    name: 'Astronomy',
    slug: 'astronomy',
    icon: Telescope,
    imageSeed: 'upho9',
    description: 'Stargazing, planetarium shows, and talks.'
  }
];

export const CategoryCarousel= () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setShowLeftArrow(scrollLeft > 0);
    // Allow a small buffer (5px) for browser rounding errors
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
    const scrollAmount = 320; 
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
    <div className="w-full relative  mt-[15rem]">
      <div className="flex items-end  justify-between px-4 mb-8 md:px-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Event Categories</h2>
          <p className="text-gray-400">Discover experiences curated just for you.</p>
        </div>
        
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!showLeftArrow}
            className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${
              !showLeftArrow 
                ? 'opacity-30 cursor-not-allowed text-gray-500' 
                : 'hover:bg-white/10 text-white hover:border-white/30'
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!showRightArrow}
            className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${
              !showRightArrow 
                ? 'opacity-30 cursor-not-allowed text-gray-500' 
                : 'hover:bg-white/10 text-white hover:border-white/30'
            }`}
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="relative scrollbar-hide">
        <div className={`absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none transition-opacity duration-300 ${showLeftArrow ? 'opacity-100' : 'opacity-0'}`} />
        
        <div className={`absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none transition-opacity duration-300 ${showRightArrow ? 'opacity-100' : 'opacity-0'}`} />

        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto px-4 md:px-8 pb-12 pt-4 scrollbar-hide snap-x snap-mandatory"
        >
          {CATEGORIES.map((category) => (
            <div key={category.id} className="snap-start">
              <CategoryCard category={category} />
            </div>
          ))}
          
          <div className="w-4 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};