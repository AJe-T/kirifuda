'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white pointer-events-none"
      initial={{ y: 0 }}
      animate={{ y: isLoading ? 0 : '-100%' }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
    >
      <div className="overflow-hidden">
        <motion.h1
          className="text-4xl md:text-6xl font-bold tracking-tighter"
          initial={{ y: 100 }}
          animate={{ y: isLoading ? 0 : -100 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          kirifuda inc.
        </motion.h1>
      </div>
    </motion.div>
  );
}
