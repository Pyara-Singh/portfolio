import React from 'react';

const AboutMe = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-[#050505] px-6 lg:px-20 py-16 overflow-hidden font-sans">
      {/* Main Container */}
      <div className="relative flex flex-col lg:flex-row items-stretch max-w-6xl w-full rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0f] shadow-[0_0_60px_rgba(94,92,230,0.15)]">

        {/* LEFT SIDE: Photo */}
        <div className="lg:w-2/5 w-full relative group min-h-[320px]">
          <img
            src="your-image-url.jpg"
            alt="Pyara Singh"
            className="w-full h-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0a0f]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-80" />
          <div className="absolute top-10 left-10 w-32 h-32 bg-[#5e5ce6]/20 blur-[80px] rounded-full" />
        </div>

        {/* RIGHT SIDE: Content */}
        <div className="lg:w-3/5 w-full px-8 py-12 lg:px-16 lg:py-16 flex flex-col justify-center bg-[#0a0a0f] relative z-20">

          {/* Section label */}
          <p className="text-xs font-medium text-white/40 uppercase tracking-widest mb-3">
            About me
          </p>

          {/* H2 heading */}
          <header className="relative mb-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#5e5ce6] to-[#3b82f6] tracking-tight leading-tight">
              Who am I?
            </h2>
            <div className="relative mt-4 w-full h-[2px] bg-white/5 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#5e5ce6] to-[#3b82f6] animate-pulse-glow shadow-[0_0_25px_#5e5ce6]" />
            </div>
          </header>

          {/* Body text */}
          <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed font-light max-w-2xl">
            <p className="drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
              I'm a passionate{" "}
              <span className="text-white font-normal">tech enthusiast and problem solver</span>{" "}
              who enjoys building real-world digital solutions. I love exploring modern technologies
              and transforming ideas into impactful applications.
            </p>

            <p className="drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
              Beyond development, I'm deeply interested in{" "}
              <span className="text-white">Artificial Intelligence, Machine Learning, and DSA</span>,
              constantly improving my problem-solving skills. My goal is to create solutions that are{" "}
              <span className="text-[#5e5ce6] font-medium">scalable, efficient,</span> and meaningful.
            </p>

            {/* Stats / meta */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div>
                <p className="text-white/80 font-mono text-xs tracking-widest uppercase mb-1">
                  3rd-Year B.Tech Student
                </p>
                <p className="text-[#5e5ce6] font-semibold text-base">
                  MERN Stack · AI/ML · DSA Enthusiast
                </p>
              </div>

              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Skilled in{" "}
                <span className="text-white font-medium">C++, DSA, JavaScript, and the MERN stack</span>,
                with growing experience in{" "}
                <span className="text-white font-medium">Python, Machine Learning, and AI-based development.</span>
              </p>

              <div className="flex items-center gap-3 text-[#5e5ce6] font-medium text-sm italic">
                <span className="animate-bounce">⚡</span>
                <span>Actively seeking opportunities to learn, build, and grow.</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { opacity: 0; transform: translateX(-100%); filter: blur(2px); }
          50% { opacity: 1; transform: translateX(0%); filter: blur(0px); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutMe;
