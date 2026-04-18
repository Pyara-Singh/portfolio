import React from 'react';
import { motion } from 'framer-motion';

const hobbies = [
  { name: "Listening to Music", icon: "🎧" },
  { name: "Photography", icon: "📷" },
  { name: "Gaming", icon: "🎮" },
  { name: "Sports & Fitness", icon: "🏀" },
];

const HobbiesSection = () => {
  return (
    <section className="flex flex-col bg-[#030014] text-white p-10 font-sans min-h-screen">
      <motion.h1
        className="text-4xl font-semibold mb-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        Hobbies
      </motion.h1>

      <motion.div
        className="flex flex-wrap gap-4 mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {hobbies.map((hobby, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.9 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={{
              scale: 1.1,
              borderColor: "#e21111",
              boxShadow: "0 0 20px rgba(94,92,230,0.2)",
            }}
            className="flex items-center space-x-4 bg-[#0a0a15] px-8 py-5 rounded-2xl border border-white/10 cursor-pointer transition-colors duration-300 group"
          >
            <motion.span
              className="text-2xl"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {hobby.icon}
            </motion.span>
            <span className="text-lg font-medium text-gray-300 group-hover:text-white transition-colors">
              {hobby.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HobbiesSection;
