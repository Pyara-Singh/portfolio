import React from "react";
import profile from "../../assets/profile.png";
import Floating from "./Floating";

export default function Home() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Right Side Image */}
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
      <div className="relative z-10 flex items-center min-h-screen pl-10 lg:pl-40 pr-6 lg:pr-20 pt-24">
        <div className="max-w-3xl">

          {/* Small label */}
          <p className="text-sm lg:text-base font-medium text-white/50 uppercase tracking-widest mb-3">
            Welcome to my portfolio
          </p>

          {/* Greeting subtitle */}
          <h2 className="text-xl lg:text-2xl mb-2 font-semibold text-white/80">Hi! I'm</h2>

          {/* H1 — Name */}
          <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent leading-tight">
            PYARA SINGH
          </h1>

          <div className="w-72 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mt-4 mb-6" />

          {/* Role tagline */}
          <p className="text-base lg:text-lg font-semibold text-white/80 mb-5 animate-slideInLeft drop-shadow-[0_0_14px_rgba(34,211,238,0.9)]">
            MERN Developer | Competitive Programmer | Tech Explorer
          </p>

          {/* Description */}
          <p className="text-sm lg:text-base text-blue-400 leading-relaxed mb-8">
            Turning logic into solutions. Building intelligent systems.
            <br />
            Solving complex problems with code and creativity.
          </p>

          {/* Skill tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              "MERN Stack Developer",
              "DSA Specialist",
              "AI Enthusiast",
              "Machine Learning",
              "Tech Explorer",
            ].map((item, index) => (
              <span
                key={index}
                className="text-sm px-4 py-2 rounded-full border border-blue-400/60 bg-white/5 text-white/90 transition-all duration-300 hover:border-red-500 hover:shadow-[0_0_18px_rgba(239,68,68,0.9)]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Info cards */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/10">
              <p className="text-xs text-cyan-300 uppercase tracking-wider mb-1">📌 Location</p>
              <p className="text-sm font-medium text-white">Delhi, India</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/10">
              <p className="text-xs text-cyan-300 uppercase tracking-wider mb-1">💼 Expertise</p>
              <p className="text-sm font-medium text-white">Problem Solving</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/10">
              <p className="text-xs text-cyan-300 uppercase tracking-wider mb-1">📞 Contact</p>
              <p className="text-sm font-medium text-white break-all">singhpyara1999@email.com</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
