"use client";

import React from "react";
import { Download } from "lucide-react"; 

function SponsorButton() {
  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#ff6fb3] to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        
        <a
          href="/brochure.pdf" 
          target="_blank"
          rel="noopener noreferrer"
          className="relative px-8 py-5 bg-white text-black font-bold text-lg md:text-xl rounded-full 
                     hover:bg-neutral-200 transition-all duration-300 ease-out 
                     shadow-2xl hover:shadow-[#ff6fb3]/40 hover:-translate-y-1 active:scale-95 flex items-center gap-3 cursor-pointer"
        >
          <span>Become our Sponsor</span>
        </a>
      </div>
      
      <p className="text-neutral-500 text-sm md:text-base max-w-lg text-center leading-relaxed">
      
        Elevate your brand visibility at the region's largest cultural and tech extravaganza.
      </p>
    </div>
  );
}

function SponsorGrid() {
  const pastSponsors = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `Partner ${i + 1}`,
    logo: `/sponsor/brand${i+1}.jpg` 
  }));

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {pastSponsors.map((sponsor) => (
        <div
          key={sponsor.id}
          className="group relative h-24 sm:h-32 bg-white rounded-lg border border-transparent 
                      flex items-center justify-center overflow-hidden 
                      cursor-pointer transition-all duration-300 
                      hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.02]"
        >
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain p-4 transition-all duration-500"
          />
        </div>
      ))}
    </div>
  );
}

export default function SponsorPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#ff6fb3] selection:text-black font-sans">
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-[#ff6fb3] rounded-full blur-[180px] opacity-[0.08]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-[#ff6fb3] rounded-full blur-[150px] opacity-[0.05]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        
        <main className="flex flex-col items-center justify-center pt-32 pb-20 px-4 text-center">
          <h1 className="text-5xl md:text-8xl font-black font-Inter tracking-tight mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-neutral-700">
              Power The Fest
            </span>
          </h1>
          
          <SponsorButton />
        </main>

        <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-300">
                Previous Editions Supported By
              </h2>
              <div className="h-0.5 w-16 bg-[#ff6fb3] mx-auto rounded-full shadow-[0_0_10px_#ff6fb3]"></div>
            </div>
            
            <SponsorGrid />
          </div>
        </section>

      </div>
    </div>
  );
}