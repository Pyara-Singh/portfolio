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
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="w-full bg-black text-white flex items-center justify-center py-20 px-6"
      aria-label="About Me section"
    >
      {/* Section label */}
      <div className="text-center">
        <p className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">
          Get to know me
        </p>
        <h2
          className={`
            text-white font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl
            leading-none text-center select-none
            transform transition-all duration-700
            ${visible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-6"}
          `}
        >
          ABOUT{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-purple-500">
            ME?
          </span>
        </h2>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .transition-all { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
