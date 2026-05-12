"use client";

import { motion, Variants } from "framer-motion";

export default function About() {
  const text1 = "株式会社切札は、デザインとテクノロジーを用いた制作および開発を行うクリエイティブ集団です。";
  const text2 = "We are a creative digital studio that crafts digital experiences through design and technology.";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="relative w-full py-48 px-4 md:px-8 z-10 bg-black/80">
      <div className="max-w-5xl mx-auto flex flex-col gap-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-500">
            About Us
          </h2>
          <h3 className="text-3xl md:text-6xl font-bold uppercase tracking-wider">
            Who We Are
          </h3>
        </motion.div>

        <div className="flex flex-col gap-12 md:w-2/3 md:ml-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
            className="text-lg md:text-2xl font-light leading-relaxed tracking-wider text-justify"
          >
            {text1.split("").map((char, index) => (
              <motion.span key={index} variants={wordVariants} className="inline-block">
                {char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
            className="text-base md:text-xl font-light leading-relaxed tracking-wider text-gray-400"
          >
            {text2.split(" ").map((word, index) => (
              <motion.span key={index} variants={wordVariants} className="inline-block mr-2">
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
