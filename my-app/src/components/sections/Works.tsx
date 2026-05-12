'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Panasonic's DIGITAL SHOWROOM",
    client: "Panasonic",
    type: "Websites",
    year: "2022"
  },
  {
    title: "WORLD MAKER βversion",
    client: "SHUEISHA",
    type: "Websites",
    year: "2021"
  },
  {
    title: "KAJIMA DX LABO",
    client: "KAJIMA CORPORATION",
    type: "Installations",
    year: "2020"
  },
  {
    title: "STRESS CHECK APP",
    client: "Sompo Himawari",
    type: "Apps",
    year: "2019"
  }
];

export default function Works() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;

    const items = containerRef.current.querySelectorAll('.work-item');

    gsap.fromTo(titleRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        }
      }
    );

    items.forEach((item) => {
      gsap.fromTo(item,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  return (
    <section id="works" className="py-32 px-8 min-h-screen relative z-10 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-20">
          Works
        </h2>

        <div ref={containerRef} className="flex flex-col gap-12 border-t border-white/20 pt-12">
          {projects.map((project, index) => (
            <div key={index} className="work-item group cursor-pointer hover-target">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12 border-b border-white/20 relative overflow-hidden">
                <div className="relative z-10 transition-transform duration-500 group-hover:translate-x-4">
                  <h3 className="text-3xl md:text-5xl font-bold mb-4">{project.title}</h3>
                  <div className="flex gap-4 text-sm uppercase tracking-widest text-white/50">
                    <span>{project.client}</span>
                    <span>/</span>
                    <span>{project.type}</span>
                  </div>
                </div>

                <div className="text-xl md:text-2xl font-light z-10 transition-transform duration-500 group-hover:-translate-x-4">
                  {project.year}
                </div>

                {/* Hover Background Effect */}
                <div className="absolute inset-0 bg-white/5 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[0.16,1,0.3,1] z-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
