"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 100 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut", // Fixed ease type error
        delay: custom * 0.1 + 0.5,
      },
    }),
  };

  const subtitleVariants: Variants = {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 1.5, delay: 1.2, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ y, opacity }}
    >
      {/* Abstract blurred background element */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute w-[60vw] h-[60vw] rounded-full bg-white blur-[120px] pointer-events-none mix-blend-screen"
      />

      <div className="z-10 text-center w-full max-w-7xl px-4 flex flex-col items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          className="overflow-hidden flex gap-4"
        >
          {["k", "i", "r", "i", "f", "u", "d", "a"].map((letter, index) => (
            <motion.span
              key={index}
              custom={index}
              variants={titleVariants}
              className="inline-block text-7xl md:text-[12vw] font-bold font-sans uppercase leading-none tracking-tighter"
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={subtitleVariants}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <p className="text-sm md:text-base tracking-[0.2em] font-light uppercase">
            Crafting Digital Experiences
          </p>
          <p className="text-xs md:text-sm text-gray-400 tracking-[0.1em] font-light">
            Through Design and Technology
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent"
        />
      </motion.div>
    </motion.section>
  );
}
