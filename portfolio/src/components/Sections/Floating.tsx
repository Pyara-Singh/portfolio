import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";

function Floating() {
  const socials = [
    { icon: <FaGithub />, link: "https://github.com/Pyara-Singh", label: "GitHub" },
    { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/in/pyara-singh-45582832b/", label: "LinkedIn" },
    { icon: <FaTwitter />, link: "https://x.com/PyaraSingh_", label: "Twitter" },
    { icon: <SiLeetcode />, link: "https://leetcode.com/u/WayTooAbove/", label: "LeetCode" },
    { icon: <MdEmail />, link: "mailto:singhpyara1999@email.com", label: "Email" },
  ];

  return (
    <div className="fixed right-10 top-1/2 -translate-y-1/2 z-40">
<div
  className="
    flex flex-col items-center gap-10
    px-6 py-12
    rounded-full
    bg-black/50
    backdrop-blur-md
    border border-white/20
    shadow-[0_0_35px_rgba(255,255,255,0.1)]
    w-24   /* smaller width */
    h-104   /* keeps original height */
  "
>
        {socials.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-white/80
              hover:text-white
              hover:scale-110
              transition-transform
              duration-300
              w-full flex justify-center
              text-3xl lg:text-[32px]
            "
            aria-label={item.label}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Floating;