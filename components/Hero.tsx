"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <div className="relative w-full">
      <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center bg-black">
        
        <div className="absolute inset-0 z-0 select-none">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 z-10"></div>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          >
            <source src="/videos/uphoria1.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="absolute left-6 md:left-20 top-0 bottom-0 w-px bg-white/5"></div>
          <div className="absolute right-6 md:right-20 top-0 bottom-0 w-px bg-white/5"></div>
          <div className="absolute top-24 md:top-20 left-0 right-0 h-px bg-white/5"></div>
          <div className="absolute bottom-24 md:bottom-20 left-0 right-0 h-px bg-white/5"></div>
        </div>
        <div className="relative z-20 w-full text-center px-4 flex flex-col items-center mt-[-10vh] md:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="flex justify-center items-center gap-3 md:gap-6 mb-4 md:mb-6">
              <span className="hidden md:block w-16 h-[1px] bg-uphoria"></span>
              <span className="font-mono text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.5em] text-uphoria-bright uppercase font-bold">
                Est. 2024 • Vol 05
              </span>
              <span className="hidden md:block w-16 h-[1px] bg-uphoria"></span>
            </div>

            <h1 className="font-serif text-[18vw] md:text-[16vw] leading-[0.8] font-black text-white tracking-tighter select-none mix-blend-overlay opacity-90">
              UPHORIA
            </h1>

            <div className="mt-8 md:mt-12 max-w-4xl mx-auto space-y-4 md:space-y-6 px-6">
              <p className="font-serif text-xl md:text-4xl italic text-gray-200">
                "Where the beat drops and the world stops."
              </p>
              <p className="text-gray-400 text-[10px] md:text-sm tracking-[0.2em] uppercase max-w-lg mx-auto leading-relaxed border-t border-b border-white/10 py-3 md:py-4">
                Three Days of Relentless Energy • Music • Art
              </p>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-6 md:bottom-10 md:right-20 z-30">
          <a
            href="#timeline"
            className="group flex items-center gap-4 md:gap-6 text-white cursor-pointer"
          >
            <div className="text-right hidden md:block">
              <span className="block text-sm uppercase tracking-widest font-bold group-hover:text-uphoria transition-colors">
                Explore Lineup
              </span>
              <span className="block text-[10px] text-gray-500 mt-1 font-mono">
                SCROLL DOWN
              </span>
            </div>
            <div className="w-12 h-12 md:w-14 md:h-14 border border-white/20 flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:border-uphoria group-hover:shadow-[0_0_15px_rgba(111,0,0,0.5)] bg-black/30 backdrop-blur-sm">
              <div className="absolute inset-0 bg-uphoria translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <ArrowRight
                size={20}
                className="relative z-10 transform group-hover:rotate-90 transition-transform duration-300"
              />
            </div>
          </a>
        </div>
      </section>
    </div>
  );
};