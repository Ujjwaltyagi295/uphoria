"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Copy from "./text-anim";

gsap.registerPlugin(ScrollTrigger);

export default function SecondSection() {
  const teamSectionRef = useRef<HTMLElement>(null);
  const cardPlaceholderEntranceRef = useRef<ScrollTrigger | null>(null);
  const cardSlideInAnimationRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const teamSection = teamSectionRef.current;
      if (!teamSection) return;

      const teamMembers = gsap.utils.toArray<HTMLElement>(".team-member");
      const teamMemberCards = gsap.utils.toArray<HTMLElement>(
        ".team-member-card"
      );

      function initTeamAnimations() {
        // Kill existing animations
        if (cardPlaceholderEntranceRef.current)
          cardPlaceholderEntranceRef.current.kill();
        if (cardSlideInAnimationRef.current)
          cardSlideInAnimationRef.current.kill();

        // Mobile: Reset all transforms
        if (window.innerWidth < 1000) {
          teamMembers.forEach((member) => {
            gsap.set(member, { clearProps: "all" });
            const teamMemberInitial = member.querySelector(
              ".team-member-name-initial h1"
            );
            if (teamMemberInitial)
              gsap.set(teamMemberInitial, { clearProps: "all" });
          });

          teamMemberCards.forEach((card) => {
            gsap.set(card, { clearProps: "all" });
          });
          return;
        }

        // Desktop animations
        cardPlaceholderEntranceRef.current = ScrollTrigger.create({
          trigger: teamSection,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;

            teamMembers.forEach((member, index) => {
              const entranceDelay = 0.15;
              const entranceDuration = 0.7;
              const entranceStart = index * entranceDelay;
              const entranceEnd = entranceStart + entranceDuration;

              if (progress >= entranceStart && progress <= entranceEnd) {
                const memberEntranceProgress =
                  (progress - entranceStart) / entranceDuration;
                const entranceY = 125 - memberEntranceProgress * 125;
                gsap.set(member, { y: `${entranceY}%` });

                const teamMemberInitial = member.querySelector(
                  ".team-member-name-initial h1"
                );
                const initialLetterScaleDelay = 0.4;
                const initialLetterScaleProgress = Math.max(
                  0,
                  (memberEntranceProgress - initialLetterScaleDelay) /
                    (1 - initialLetterScaleDelay)
                );
                if (teamMemberInitial) {
                  gsap.set(teamMemberInitial, {
                    scale: initialLetterScaleProgress,
                  });
                }
              } else if (progress > entranceEnd) {
                gsap.set(member, { y: `0%` });
                const teamMemberInitial = member.querySelector(
                  ".team-member-name-initial h1"
                );
                if (teamMemberInitial) {
                  gsap.set(teamMemberInitial, { scale: 1 });
                }
              }
            });
          },
        });

        cardSlideInAnimationRef.current = ScrollTrigger.create({
          trigger: teamSection,
          start: "top top",
          end: `+=${window.innerHeight * 2}`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;

            teamMemberCards.forEach((card, index) => {
              const slideInStagger = 0.075;
              const xRotationDuration = 0.4;
              const xRotationStart = index * slideInStagger;
              const xRotationEnd = xRotationStart + xRotationDuration;

              if (progress >= xRotationStart && progress <= xRotationEnd) {
                const cardProgress =
                  (progress - xRotationStart) / xRotationDuration;
                const cardInitialX = 300 - index * 100;
                const cardTargetX = -50;
                const cardSlideInX =
                  cardInitialX + cardProgress * (cardTargetX - cardInitialX);
                const cardSlideInRotation = 20 - cardProgress * 20;

                gsap.set(card, {
                  x: `${cardSlideInX}%`,
                  rotation: cardSlideInRotation,
                });
              } else if (progress > xRotationEnd) {
                gsap.set(card, {
                  x: `-50%`,
                  rotation: 0,
                });
              }

              const cardScaleStagger = 0.12;
              const cardScaleStart = 0.4 + index * cardScaleStagger;
              const cardScaleEnd = 1;

              if (progress >= cardScaleStart && progress <= cardScaleEnd) {
                const scaleProgress =
                  (progress - cardScaleStart) / (cardScaleEnd - cardScaleStart);
                const scaleValue = 0.75 + scaleProgress * 0.25;
                gsap.set(card, { scale: scaleValue });
              } else if (progress > cardScaleEnd) {
                gsap.set(card, { scale: 1 });
              }
            });
          },
        });
      }

      let resizeTimer: NodeJS.Timeout;
      const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          initTeamAnimations();
          ScrollTrigger.refresh();
        }, 250);
      };

      window.addEventListener("resize", handleResize);
      initTeamAnimations();

      return () => {
        window.removeEventListener("resize", handleResize);
        if (cardPlaceholderEntranceRef.current)
          cardPlaceholderEntranceRef.current.kill();
        if (cardSlideInAnimationRef.current)
          cardSlideInAnimationRef.current.kill();
      };
    },
    { scope: teamSectionRef }
  );

  return (
    <div className="relative bg-black font-monument">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] mb-20 overflow-hidden p-4 pb-0 flex justify-center items-end text-center bg-black">
        <Copy blockColor="#DC0000">
          <h1 className="w-3/4 max-lg:w-full text-[10rem] max-lg:text-[4rem] font-extrabold uppercase leading-[0.8] text-white">
            THE ARTISTS
          </h1>
        </Copy>
      </section>

      {/* Team Section */}
      <section
        className="team relative w-full h-screen overflow-hidden px-4 pb-4 pt-0 flex gap-4 max-lg:h-[250vh] max-lg:flex-col max-lg:items-center bg-black"
        ref={teamSectionRef}
      >
        {/* Team Member 1 */}
        <div
          className="team-member flex-1 relative w-full h-full border-2 border-dashed border-[rgba(242,245,234,0.35)] rounded-3xl z-[2] max-lg:max-w-[400px] transform translate-y-[125%] max-lg:translate-y-0"
          style={{ willChange: "transform" }}
        >
          <div className="team-member-name-initial absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <h1
              className="text-[20rem] max-lg:text-[4rem] font-extrabold uppercase leading-[0.8] text-white transform scale-0 max-lg:scale-100"
              style={{ willChange: "transform" }}
            >
              W
            </h1>
          </div>
          {/* Card 1 */}
          <div
            className="team-member-card absolute top-1/2 left-1/2 w-[calc(100%+4px)] h-[calc(100%+4px)] p-0 overflow-hidden bg-[#f2f5ea] rounded-3xl transform -translate-y-1/2 translate-x-[300%] scale-75 rotate-[20deg] max-lg:translate-x-[-50%] max-lg:scale-100 max-lg:rotate-0"
            style={{ willChange: "transform" }}
          >
            <div className="relative w-full h-full">
              <div className="w-full h-full relative shadow-lg">
                <Image
                  src="/reveal.png"
                  alt="Caspian Merlow"
                  fill
                  sizes="(max-width: 400px) 100vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Team Member 2 */}
        <div
          className="team-member flex-1 relative w-full h-full border-2 border-dashed border-[rgba(242,245,234,0.35)] rounded-3xl z-[1] max-lg:max-w-[400px] transform translate-y-[125%] max-lg:translate-y-0"
          style={{ willChange: "transform" }}
        >
          <div className="team-member-name-initial absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <h1
              className="text-[20rem] max-lg:text-[4rem] font-extrabold uppercase leading-[0.8] text-white transform scale-0 max-lg:scale-100"
              style={{ willChange: "transform" }}
            >
              H
            </h1>
          </div>
          {/* Card 2 */}
          <div
            className="team-member-card absolute top-1/2 left-1/2 w-[calc(100%+4px)] h-[calc(100%+4px)] p-0 overflow-hidden bg-[#f2f5ea] rounded-3xl transform -translate-y-1/2 translate-x-[200%] scale-75 rotate-[20deg] max-lg:translate-x-[-50%] max-lg:scale-100 max-lg:rotate-0"
            style={{ willChange: "transform" }}
          >
            <div className="relative w-full h-full">
              <div className="w-full h-full relative shadow-lg">
                <Image
                  src="/reveal.png"
                  alt="Evander Coren"
                  fill
                  sizes="(max-width: 400px) 100vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Team Member 3 */}
        <div
          className="team-member flex-1 relative w-full h-full border-2 border-dashed border-[rgba(242,245,234,0.35)] rounded-3xl z-[0] max-lg:max-w-[400px] transform translate-y-[125%] max-lg:translate-y-0"
          style={{ willChange: "transform" }}
        >
          <div className="team-member-name-initial absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <h1
              className="text-[20rem] max-lg:text-[4rem] font-extrabold uppercase leading-[0.8] text-white transform scale-0 max-lg:scale-100"
              style={{ willChange: "transform" }}
            >
              O
            </h1>
          </div>
          {/* Card 3 */}
          <div
            className="team-member-card absolute top-1/2 left-1/2 w-[calc(100%+4px)] h-[calc(100%+4px)] p-0 overflow-hidden bg-[#f2f5ea] rounded-3xl transform -translate-y-1/2 translate-x-[100%] scale-75 rotate-[20deg] max-lg:translate-x-[-50%] max-lg:scale-100 max-lg:rotate-0"
            style={{ willChange: "transform" }}
          >
            <div className="relative w-full h-full">
              <div className="w-full h-full relative shadow-lg">
                <Image
                  src="/reveal.png"
                  alt="Leopold Draven"
                  fill
                  sizes="(max-width: 400px) 100vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}