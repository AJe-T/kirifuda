'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2.2, // after preloader
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10 mix-blend-difference"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-6"
        >
          kirifuda inc.
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-xl uppercase tracking-widest max-w-2xl mx-auto px-4"
        >
          Crafting digital experiences through design and technology.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mix-blend-difference"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/50 relative overflow-hidden">
          <motion.div
            className="w-full h-full bg-white origin-top"
            animate={{
              scaleY: [0, 1, 0],
              translateY: ['-100%', '0%', '100%']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
