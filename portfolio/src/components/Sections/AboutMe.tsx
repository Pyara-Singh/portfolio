import React, { useEffect, useRef, useState } from "react";

export default function AboutMe() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            // If you want the animation only once, unobserve after visible:
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 } // adjust how much must be visible before triggering
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="w-full h-250 bg-black text-white flex items-center justify-center py-24 px-6"
      aria-label="About Me section"
    >
      <h1
        className={`
          text-white font-extrabold text-6xl sm:text-7xl md:text-[6.5rem] lg:text-[8rem]
          leading-none text-center select-none
          transform transition-all duration-800
          ${visible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-6"}
        `}
      >
        ABOUT{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-purple-500">
          ME?
        </span>
      </h1>

      <style>{`
        /* fallback for older browsers if needed */
        @media (prefers-reduced-motion: reduce) {
          .transition-all { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
