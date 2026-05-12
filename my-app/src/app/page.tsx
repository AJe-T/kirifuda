'use client';

import dynamic from 'next/dynamic';
import Navigation from '@/components/ui/Navigation';
import Preloader from '@/components/sections/Preloader';
import Hero from '@/components/sections/Hero';
import Works from '@/components/sections/Works';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';

const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false });

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <Preloader />
      <Navigation />
      <Scene />

      <div className="relative z-10 flex flex-col">
        <Hero />
        <Works />
        <About />
        <Contact />
      </div>
    </main>
  );
}
