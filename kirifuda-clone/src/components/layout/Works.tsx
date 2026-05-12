"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";


const works = [
  {
    title: "Panasonic's DIGITAL SHOWROOM",
    client: "Panasonic",
    type: "Websites",
    year: "2022",
  },
  {
    title: "WORLD MAKER βversion",
    client: "SHUEISHA",
    type: "Websites",
    year: "2021",
  },
  {
    title: "KAJIMA DX LABO",
    client: "KAJIMA CORPORATION",
    type: "Installations / XR",
    year: "2020",
  },
  {
    title: "STRESS CHECK APP",
    client: "Sompo Himawari Life Insurance",
    type: "Experiential Events",
    year: "2019",
  },
];

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // List items staggered reveal
      if (listRef.current) {
        const items = listRef.current.children;
        gsap.fromTo(
          items,
          { y: 50, opacity: 0, filter: "blur(10px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 70%",
            },
          }
        );

        // Parallax effect on list
        gsap.to(listRef.current, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative w-full min-h-screen py-32 px-4 md:px-8 z-10 bg-black/50 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold font-sans uppercase tracking-wider mb-24"
        >
          Works
        </h2>

        <ul ref={listRef} className="flex flex-col gap-12 md:gap-24">
          {works.map((work, index) => (
            <li
              key={index}
              className="group relative flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 cursor-pointer"
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-white/5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-[-1]" />

              <div className="flex flex-col gap-4">
                <span className="text-xs tracking-widest text-gray-500 font-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-3xl md:text-5xl font-bold group-hover:text-white/80 transition-colors duration-300">
                  {work.title}
                </h3>
              </div>

              <div className="flex flex-col md:text-right gap-1 mt-4 md:mt-0">
                <span className="text-sm font-bold uppercase tracking-wider">
                  {work.client}
                </span>
                <span className="text-xs text-gray-400 uppercase tracking-widest">
                  {work.type}
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  {work.year}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
