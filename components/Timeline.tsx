"use client"
import { useRef, useLayoutEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scheduleData = [
  {
    day: "Day 01",
    date: "Nov 14",
    events: [
      { 
        time: '09:00', 
        title: 'Festival Gates Open', 
        type: 'Morning', 
        location: 'Main Gate • North Wing',
        description: "The journey begins here. Collect your RFID festival bands, welcome kits, and map. Early birds get exclusive merch."
      },
      { 
        time: '11:00', 
        title: 'Battle of Bands', 
        type: 'Morning', 
        location: 'Amphitheater • Zone A',
        description: "Witness the clash of the titans. Top 10 college bands from across the country compete for the golden pick."
      },
      { 
        time: '14:00', 
        title: 'Art & Graffiti Showcase', 
        type: 'Afternoon', 
        location: 'Open Gallery • Zone B',
        description: "A live exhibition of raw talent. Watch artists transform blank canvases and walls into masterpieces in real-time."
      },
      { 
        time: '20:00', 
        title: 'EDM Night ft. Nucleya', 
        type: 'Night', 
        location: 'Concert Ground • Main Arena',
        description: "The main event. Bass drops, lasers, cryo-jets, and a crowd of 5000+ jumping in unison."
      },
    ]
  },
  {
    day: "Day 02",
    date: "Nov 15",
    events: [
      { 
        time: '10:00', 
        title: 'Tech Expo & VR Gaming', 
        type: 'Morning', 
        location: 'Innovation Hub • Zone D',
        description: "Experience the future. VR stations, AI art generators, and robotics showcases interactive for all attendees."
      },
      { 
        time: '13:00', 
        title: 'Street Rap Cypher', 
        type: 'Afternoon', 
        location: 'Underground • Zone C',
        description: "Underground rappers take the mic. Raw bars, heavy beats, and the search for the next lyrical genius."
      },
      { 
        time: '16:00', 
        title: 'Street Dance Face-off', 
        type: 'Afternoon', 
        location: 'Central Plaza • Zone C',
        description: "The beat drops, the crowd roars. 1v1 breakdance battles and crew showcases. High energy, insane moves."
      },
      { 
        time: '19:00', 
        title: 'Indie Rock Headliner', 
        type: 'Evening', 
        location: 'Main Stage',
        description: "Soulful melodies meets electric guitars. A sunset performance that transitions into a high-voltage rock night."
      },
    ]
  },
  {
    day: "Day 03",
    date: "Nov 16",
    events: [
      { 
        time: '12:00', 
        title: 'Cosplay Parade', 
        type: 'Afternoon', 
        location: 'Festival Boulevard',
        description: "Characters from anime, gaming, and pop culture take over the streets. Best costume takes home the grand prize."
      },
      { 
        time: '15:00', 
        title: 'Stand-up Comedy Special', 
        type: 'Afternoon', 
        location: 'Auditorium',
        description: "Laughter therapy before the final party. Featuring top tier comics roasting the festival culture."
      },
      { 
        time: '18:00', 
        title: 'Fashion Runway', 
        type: 'Evening', 
        location: 'Main Stage • Grand Hall',
        description: "Theme: 'Cyberpunk 2077'. The runway comes alive with neon, futuristic designs, and avant-garde couture."
      },
      { 
        time: '22:00', 
        title: 'Closing Ceremony & Fireworks', 
        type: 'Night', 
        location: 'Main Arena',
        description: "The grand finale. A massive pyrotechnic display synchronized to the festival anthem. See you next year."
      },
    ]
  }
];

export const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  
  const [activeTab, setActiveTab] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      

      gsap.fromTo(
        lineRef.current,
        { 
          scaleY: 0, 
          transformOrigin: "top center" 
        },
        {
          scaleY: 1, 
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center", 
            end: "bottom center", 
            scrub: 0.5, 
          },
        }
      );
    }, containerRef);

    const timer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 100);

    return () => {
        ctx.revert();
        clearTimeout(timer);
    };
  }, [activeTab]); 

  return (
    <section
      id="timeline"
      className="py-20 mt-[8rem] md:py-32 bg-black text-white relative z-10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-20 relative z-10">
        
        {/* Header Section */}
        <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
           <div className="flex items-center gap-4 mb-4">
              <span className="w-8 md:w-12 h-[1px] bg-uphoria"></span>
              <span className="text-uphoria font-mono text-xs md:text-sm tracking-[0.3em] uppercase">// 03 THE SCHEDULE</span>
              <span className="w-8 md:w-12 h-[1px] bg-uphoria"></span>
           </div>
           <h2 className="text-5xl md:text-9xl font-serif font-bold mb-6 md:mb-8 text-white">Lineup</h2>
           <p className="text-white max-w-2xl text-base md:text-xl font-light leading-relaxed px-4 mb-10">
             A carefully curated flow of events designed to keep your adrenaline pumping from sunrise to midnight.
           </p>

           <div className="flex flex-wrap justify-center gap-4 md:gap-8 z-20">
             {scheduleData.map((day, index) => (
               <button
                 key={index}
                 onClick={() => setActiveTab(index)}
                 className={`
                   relative px-6 py-3 md:px-8 md:py-4 transition-all duration-300 group
                   ${activeTab === index ? 'text-black' : 'text-white hover:text-uphoria'}
                 `}
               >
                 {activeTab === index && (
                   <motion.div
                     layoutId="activeTab"
                     className="absolute inset-0 bg-uphoria skew-x-[-12deg] rounded-sm"
                     transition={{ type: "spring", stiffness: 300, damping: 30 }}
                   />
                 )}
                 
                 <div className={`absolute inset-0 border border-white/20 skew-x-[-12deg] rounded-sm transition-opacity duration-300 ${activeTab === index ? 'opacity-0' : 'opacity-100 group-hover:border-uphoria'}`}></div>

                 <div className="relative flex flex-col items-center z-10 leading-none">
                    <span className={`text-lg md:text-2xl font-bold font-serif ${activeTab === index ? 'text-black' : ''}`}>
                      {day.day}
                    </span>
                    <span className={`text-[10px] uppercase tracking-widest mt-1 font-mono ${activeTab === index ? 'text-black/70' : 'text-white/50'}`}>
                      {day.date}
                    </span>
                 </div>
               </button>
             ))}
           </div>
        </div>
        <div ref={containerRef} className="relative max-w-6xl mx-auto min-h-[800px]">
          
          <div 
            ref={lineRef}
            className="absolute left-[15px] md:left-1/2 top-0 -bottom-32 w-1 bg-gradient-to-b from-uphoria via-white to-uphoria/40"
          ></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-20 md:space-y-32 pt-10"
            >
              {scheduleData[activeTab].events.map((event, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-24 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} pl-12 md:pl-0 group w-full`}>
                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>
                      <div className="flex items-center gap-3 mb-2 md:mb-4">
                          <span className="inline-block py-1 px-3 bg-uphoria/10 text-uphoria text-[10px] font-bold uppercase tracking-[0.2em] rounded border border-uphoria/20">
                            {event.type}
                          </span>
                      </div>
                      
                      <h3 className="text-2xl md:text-5xl font-sans font-bold text-white group-hover:text-uphoria transition-colors duration-300 mb-3 md:mb-4 leading-tight">
                        {event.title}
                      </h3>
                      
                      <p className="text-white mb-4 md:mb-6 text-sm md:text-lg leading-relaxed max-w-md font-light">
                          {event.description}
                      </p>
                      
                      <div className="flex items-center gap-2 text-white text-[10px] md:text-xs uppercase tracking-widest font-mono border-t border-white/10 pt-4 w-full md:w-auto">
                          <span className="w-1.5 h-1.5 bg-uphoria rounded-full"></span>
                          {event.location}
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-[6px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 bg-black border-[3px] border-uphoria rounded-full z-10 shadow-[0_0_20px_rgba(111,0,0,0.8)] group-hover:scale-150 transition-transform duration-300 mt-1 md:mt-0"></div>

                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                    <span className="font-serif text-5xl md:text-8xl text-white font-bold group-hover:text-white/40 transition-colors duration-500 block">
                      {event.time}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};