import React from "react";
import profile from "../../assets/profile.png";
import Floating from "./Floating";

export default function Home() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Right Side Image (decorative) */}
      <div
        className="absolute inset-0 bg-no-repeat bg-contain opacity-80 pointer-events-none"
        style={{
          backgroundImage: `url(${profile})`,
          backgroundPosition: "right 170px center",
        }}
        aria-hidden="true"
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
          <h2 className="text-4xl lg:text-6xl mb-3 font-semibold">Hi! I’m</h2>

          <h1 className="text-5xl lg:text-8xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent leading-tight">
            PYARA SINGH
          </h1>

          <div className="w-[19.25rem] h-1 bg-gradient-to-r from-purple-500 to-blue-500 mt-4 mb-7" />

          <p className="text-xl lg:text-2xl font-semibold text-white/80 mb-7 animate-slideInLeft drop-shadow-[0_0_14px_rgba(34,211,238,0.9)]">
            MERN Developer | Competitive Programmer | Tech Explorer
          </p>

          <p className="text-lg lg:text-2xl text-blue-400 leading-relaxed mb-10">
            Turning logic into solutions. Building intelligent systems.
            <br />
            Solving complex problems with code and creativity.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            {[
              "MERN Stack Developer",
              "DSA Specialist",
              "AI Enthusiast",
              "Machine Learning",
              "Tech Explorer",
            ].map((item, index) => (
              <span
                key={index}
                className="text-sm lg:text-2xl px-4 lg:px-10 py-2 lg:py-5 rounded-full border-2 border-blue-400/60 bg-white/5 text-white transition-all duration-300 hover:border-red-500 hover:shadow-[0_0_18px_rgba(239,68,68,0.9)]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-full sm:w-72 bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10">
              <p className="text-lg lg:text-xl text-cyan-300">📌 Location</p>
              <p className="text-lg lg:text-xl text-white">Delhi, India</p>
            </div>

            <div className="w-full sm:w-72 bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10">
              <p className="text-lg lg:text-xl text-cyan-300">💼 Expertise</p>
              <p className="text-lg lg:text-xl text-white">Problem Solving</p>
            </div>

            <div className="w-full sm:w-72 bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10">
              <p className="text-lg lg:text-xl text-cyan-300">📞 Contact</p>
              <p className="text-lg lg:text-xl text-white">singhpyara1999@email.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
