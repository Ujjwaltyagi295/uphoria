"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const marqueeRows = [
  {
    id: 1,
    direction: "left", 
    items: [
      { type: "image", src: "/marquee/upho1.jpg" },
      { type: "text", content: "Ecstasy" },
      { type: "image", src: "/marquee/upho2.jpg" },
      { type: "image", src: "/marquee/upho3.jpg" },
      { type: "image", src: "/marquee/upho4.jpg" },
    ],
  },
  {
    id: 2,
    direction: "right", 
    items: [
      { type: "image", src: "/marquee/upho5.jpg" },
      { type: "image", src: "/marquee/upho6.jpg" },
      { type: "image", src: "/marquee/upho7.jpg" },
      { type: "text", content: "Vibrance" },
      { type: "image", src: "/marquee/upho8.jpg" },
    ],
  },
  {
    id: 3,
    direction: "left",
    items: [
      { type: "image", src: "/marquee/upho9.jpg" },
      { type: "text", content: "Carnival" },
      { type: "image", src: "/marquee/upho10.jpg" },
      { type: "image", src: "/marquee/upho11.jpg" },
      { type: "image", src: "/marquee/upho12.jpg" },
    ],
  },
  {
    id: 4,
    direction: "right",
    items: [
      { type: "image", src: "/marquee/upho13.jpg" },
      { type: "image", src: "/marquee/upho14.jpg" },
      { type: "image", src: "/marquee/upho15.jpg" },
      { type: "text", content: "Exuberance" },
      { type: "image", src: "/marquee/upho16.jpg" },
    ],
  },
];

const MarqueeSpotlight = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const scrollTriggerInstances = [];

      const initSpotlight = () => {
        const headings = containerRef.current.querySelectorAll(".marquee-text");
        
        headings.forEach((h1) => {
          if (h1.classList.contains("is-split")) return;
          new SplitType(h1, { types: "chars" });
          h1.classList.add("is-split");
        });

        const rows = containerRef.current.querySelectorAll(".marquee-row");

        rows.forEach((row, index) => {
          const marqueeTrack = row.querySelector(".marquee-track");
          const chars = row.querySelectorAll(".char");
          
          const isEven = index % 2 === 0;
          const startX = isEven ? "0%" : "-20%";
          const endX = isEven ? "-20%" : "0%";
          const marqueeTrigger = gsap.fromTo(
            marqueeTrack,
            { x: startX },
            {
              x: endX,
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "150% top",
                scrub: 1,
              },
              ease: "none",
              force3D: true,
            }
          );

          const charsTrigger = gsap.fromTo(
            chars,
            { fontWeight: 100 },
            {
              fontWeight: 900,
              duration: 1,
              ease: "none",
              stagger: {
                each: 0.05,
                from: "center",
              },
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                end: "top 20%",
                scrub: true,
              },
            }
          );

          if (marqueeTrigger.scrollTrigger) scrollTriggerInstances.push(marqueeTrigger.scrollTrigger);
          if (charsTrigger.scrollTrigger) scrollTriggerInstances.push(charsTrigger.scrollTrigger);
        });

        ScrollTrigger.refresh();
      };
      const timer = setTimeout(initSpotlight, 100);

      return () => {
        clearTimeout(timer);
        scrollTriggerInstances.forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-black mt-[15rem] overflow-hidden z-10"
    >
      <div className="flex flex-col justify-center w-full h-[100vh] lg:h-[150vh] overflow-hidden">
        
        {marqueeRows.map((row) => (
          <div 
            key={row.id}
            className="marquee-row relative w-[200%] lg:w-[125%] h-[150px] lg:h-[250px] flex items-center gap-4 mb-4"
          >
            <div className="marquee-track flex gap-4 w-full h-full will-change-transform">
              
              {row.items.map((item, i) => (
                <div 
                  key={i} 
                  className={`relative flex-1 h-full flex justify-center items-center rounded-2xl overflow-hidden min-w-[150px] lg:min-w-[200px]  bg-black  ${
                    item.type === 'text' ? 'grow-[1.5]' : ''
                  }`}
                >
                  {item.type === "image" ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={item.src}
                        alt="Spotlight Image"
                        fill
                        sizes="(max-width: 768px) 33vw, 20vw"
                        className="object-cover"
                        priority={row.id === 1} 
                      />
                    </div>
                  ) : (
                    <h1 className="marquee-text m-0 uppercase text-white font-[900] text-[2.5rem] lg:text-[4.25rem] leading-[0.9] tracking-tighter whitespace-nowrap font-sans">

                      {item.content}
                    </h1>
                  )}
                </div>
              ))}

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default MarqueeSpotlight;