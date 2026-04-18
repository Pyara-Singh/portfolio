import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";

const socials = [
  { icon: <FaGithub />, link: "https://github.com/Pyara-Singh", label: "GitHub" },
  { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/in/pyara-singh-45582832b/", label: "LinkedIn" },
  { icon: <FaTwitter />, link: "https://x.com/PyaraSingh_", label: "Twitter" },
  { icon: <SiLeetcode />, link: "https://leetcode.com/u/WayTooAbove/", label: "LeetCode" },
  { icon: <MdEmail />, link: "mailto:singhpyara1999@email.com", label: "Email" },
];

function Floating() {
  return (
    <motion.div
      className="fixed right-10 top-1/2 -translate-y-1/2 z-40"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
    >
      <div className="flex flex-col items-center gap-10 px-6 py-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 shadow-[0_0_35px_rgba(255,255,255,0.1)] w-24 h-104">
        {socials.map((item, index) => (
          <motion.a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 w-full flex justify-center text-3xl lg:text-[32px]"
            aria-label={item.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 + index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.25, color: "#ffffff" }}
            whileTap={{ scale: 0.9 }}
          >
            {item.icon}
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

export default Floating;
