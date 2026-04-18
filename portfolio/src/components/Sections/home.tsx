import React from "react";
import profile from "../../assets/profile.png";
import Floating from "./Floating";
import { motion } from "framer-motion";

const tags = [
  "MERN Stack Developer",
  "DSA Specialist",
  "AI Enthusiast",
  "Machine Learning",
  "Tech Explorer",
];

const infoCards = [
  { label: "📌 Location", value: "Delhi, India" },
  { label: "💼 Expertise", value: "Problem Solving" },
  { label: "📞 Contact", value: "singhpyara1999@email.com" },
];

export default function Home() {
  return (
    <section id="home" className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Right Side Image */}
      <motion.div
        className="absolute inset-0 bg-no-repeat bg-contain opacity-80 pointer-events-none"
        style={{
          backgroundImage: `url(${profile})`,
          backgroundPosition: "right 170px center",
        }}
        aria-hidden="true"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 0.8, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Dark Gradient Fade */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"
        aria-hidden="true"
      />

      {/* Floating Social Panel */}
      <Floating />

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen pl-10 lg:pl-40 pr-6 lg:pr-20 pt-20">
        <div className="max-w-3xl">

          <motion.h2
            className="text-4xl lg:text-6xl mb-3 font-semibold"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Hi! I'm
          </motion.h2>

          <motion.h1
            className="text-5xl lg:text-8xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            PYARA SINGH
          </motion.h1>

          <motion.div
            className="w-[19.25rem] h-1 bg-gradient-to-r from-purple-500 to-blue-500 mt-4 mb-7"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          />

          <motion.p
            className="text-xl lg:text-2xl font-semibold text-white/80 mb-7 drop-shadow-[0_0_14px_rgba(34,211,238,0.9)]"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            MERN Developer | Competitive Programmer | Tech Explorer
          </motion.p>

          <motion.p
            className="text-lg lg:text-2xl text-blue-400 leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
          >
            Turning logic into solutions. Building intelligent systems.
            <br />
            Solving complex problems with code and creativity.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mb-10"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } },
            }}
          >
            {tags.map((item, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                whileHover={{
                  scale: 1.07,
                  boxShadow: "0 0 18px rgba(239,68,68,0.9)",
                  borderColor: "rgb(239,68,68)",
                }}
                className="text-sm lg:text-2xl px-4 lg:px-10 py-2 lg:py-5 rounded-full border-2 border-blue-400/60 bg-white/5 text-white transition-colors duration-300 cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 1.5 } },
            }}
          >
            {infoCards.map((card, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="w-full sm:w-72 bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10 cursor-default"
              >
                <p className="text-lg lg:text-xl text-cyan-300">{card.label}</p>
                <p className="text-lg lg:text-xl text-white">{card.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
