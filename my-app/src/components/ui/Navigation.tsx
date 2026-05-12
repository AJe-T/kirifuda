'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navigation() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center mix-blend-difference text-white"
    >
      <Link href="/" className="text-xl font-bold tracking-tighter hover-target">
        kirifuda inc.
      </Link>

      <nav className="flex gap-8 text-sm uppercase tracking-widest">
        <Link href="#works" className="hover:opacity-70 transition-opacity hover-target">Works</Link>
        <Link href="#about" className="hover:opacity-70 transition-opacity hover-target">About</Link>
        <Link href="#contact" className="hover:opacity-70 transition-opacity hover-target">Contact</Link>
      </nav>
    </motion.header>
  );
}
