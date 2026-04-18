import React from "react";
import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="w-full h-250 bg-black text-white flex items-center justify-center py-24 px-6"
      aria-label="About Me section"
    >
      <motion.h1
        className="text-white font-extrabold text-6xl sm:text-7xl md:text-[6.5rem] lg:text-[8rem] leading-none text-center select-none"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        ABOUT{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-purple-500">
          ME?
        </span>
      </motion.h1>
    </section>
  );
}
