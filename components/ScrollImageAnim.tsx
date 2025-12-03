"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { SplitText } from "gsap/dist/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const scatterDirections = [
  { x: 1.3, y: 0.7 },
  { x: -1.5, y: 1.0 },
  { x: 1.1, y: -1.3 },
  { x: -1.7, y: -0.8 },
  { x: 0.8, y: 1.5 },
  { x: -1.0, y: -1.4 },
  { x: 1.6, y: 0.3 },
  { x: -0.7, y: 1.7 },
  { x: 1.2, y: -1.6 },
];

export default function ScrollImageAnim() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLHeadingElement>(null);
  const outroRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const images = imageRefs.current.filter((el): el is HTMLDivElement => el !== null);
    const coverWrapper = videoWrapperRef.current;
    const introHeader = introRef.current;
    const outroHeader = outroRef.current;

    if (!introHeader || !outroHeader || !coverWrapper || images.length === 0) return;

    const introSplit = new SplitText(introHeader, { type: "words" });
    const outroSplit = new SplitText(outroHeader, { type: "words" });

    gsap.set(introSplit.words, { opacity: 1 });
    gsap.set(outroSplit.words, { opacity: 0 });
    gsap.set(images, { x: 0, y: 0, z: -800, scale: 0 });
    gsap.set(coverWrapper, { z: -800, scale: 0, x: 0, y: 0 });

    const getEndPosition = (index: number) => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const isMobile = screenWidth < 900;
      const scatterMultiplier = isMobile ? 2.2 : 0.45;
      const dir = scatterDirections[index] || { x: 0, y: 0 };
      
      return {
        x: dir.x * screenWidth * scatterMultiplier,
        y: dir.y * screenHeight * scatterMultiplier,
      };
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${window.innerHeight * 7}px`,
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      },
    });

    // Animation sequence
    images.forEach((img, i) => {
      const staggerTime = i * 0.04;
      tl.to(img, {
        x: () => getEndPosition(i).x,
        y: () => getEndPosition(i).y,
        z: 1500,
        scale: () => (window.innerWidth < 900 ? 3 : 1.6),
        duration: 0.33,
        ease: "none",
      }, staggerTime);
    });

    tl.to(introSplit.words, {
      opacity: 0,
      stagger: { amount: 0.1, from: "start" },
      duration: 0.15,
      ease: "none",
    }, 0.45);

    tl.to(coverWrapper, {
      z: 100,
      scale: 1,
      duration: 0.3, 
      ease: "none",
    }, 0.55);

    tl.to(outroSplit.words, {
      opacity: 1,
      stagger: { amount: 0.15, from: "start" },
      duration: 0.25,
      ease: "none",
    }, 0.75);

    return () => {
      introSplit.revert();
      outroSplit.revert();
    };
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden"
    >
      <div className="fixed inset-0 bg-black -z-10" />
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ 
          transformStyle: "preserve-3d",
          perspective: "2000px"
        }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            ref={(el) => { imageRefs.current[i] = el; }}
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] max-md:w-[300px] max-md:h-[200px] will-change-transform"
          >
            <Image
              src={`/image/upho${i + 1}.jpg`}
              alt="Spotlight Image"
              fill
              sizes="(max-width: 768px) 300px, 500px"
              className="object-cover rounded-lg"
              priority={i < 2}
            />
          </div>
        ))}
      </div>
      <div 
        className="absolute inset-0"
        style={{ 
          transformStyle: "preserve-3d",
          perspective: "2000px"
        }}
      >
        <div
          ref={videoWrapperRef}
          className="w-full h-full overflow-hidden will-change-transform"
          style={{ 
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden"
          }}
        >
          <video
            src="/videos/uphoria2.mp4"
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>
      </div>

      {/* Intro text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-1/2 max-lg:w-full max-lg:px-8 z-10 pointer-events-none">
        <h1 
          ref={introRef} 
          className="text-3xl max-md:text-2xl font-bold text-white font-monumented"
        >
          WHERE SOME STORIES WRITE THEMSELVES
        </h1>
      </div>

      {/* Outro text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-1/2 max-lg:w-full max-lg:px-8 z-20 pointer-events-none">
        <h1 
          ref={outroRef} 
          className="text-3xl max-md:text-2xl font-bold uppercase text-white font-monumented"
        >
          Where the vibe becomes unforgettable.
        </h1>
      </div>
    </section>
  )}