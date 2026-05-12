'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<HTMLParagraphElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    textRefs.current.forEach((text) => {
      gsap.fromTo(text,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  const addToRefs = (el: HTMLParagraphElement) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section id="about" className="py-32 px-8 min-h-screen relative z-10 bg-white text-black mix-blend-normal">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20" ref={containerRef}>
        <div className="md:w-1/3">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase sticky top-32">
            About
          </h2>
        </div>

        <div className="md:w-2/3 flex flex-col gap-12 text-xl md:text-3xl leading-relaxed">
          <p ref={addToRefs}>
            株式会社切札は、デザインとテクノロジーを用いた制作および開発を行うクリエイティブ集団です。
          </p>
          <p ref={addToRefs}>
            We are a creative digital studio that crafts digital experiences through design and technology.
          </p>
          <p ref={addToRefs}>
            Webサイト・スマートフォンアプリ・映像・デジタルサイネージ・インスタレーション・XRなど、さまざまなデジタル広告制作業務を行なっています。
          </p>
          <p ref={addToRefs}>
            We focus on Websites, apps, interactive videos, installations, VR & AR experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
