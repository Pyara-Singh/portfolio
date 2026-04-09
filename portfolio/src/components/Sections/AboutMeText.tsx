import React from 'react';

const AboutMe = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-[#050505] p-6 lg:p-20 overflow-hidden font-sans">
      {/* Main Container */}
      <div className="relative flex flex-col lg:flex-row items-stretch max-w-[1600px] w-full min-h-[850px] gap-0 rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0f] shadow-[0_0_60px_rgba(94,92,230,0.15)]">
        
        {/* LEFT SIDE: Photo Section */}
        <div className="lg:w-1/2 w-full relative group">
          <img 
            src="your-image-url.jpg" 
            alt="Kunj Desai" 
            className="w-full h-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0a0f]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-80" />
          <div className="absolute top-10 left-10 w-32 h-32 bg-[#5e5ce6]/20 blur-[80px] rounded-full" />
        </div>

        {/* RIGHT SIDE: Content Section */}
        <div className="lg:w-1/2 w-full p-10 md:p-16 lg:p-24 flex flex-col justify-center bg-[#0a0a0f] relative z-20">
          
          <header className="relative mb-12">
            {/* --- PURPLE & BLUE GRADIENT HEADING (No Glow) --- */}
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#5e5ce6] to-[#3b82f6] tracking-tighter">
              Who am I?
            </h2>
            
            {/* --- ANIMATED GLOWING UNDERLINE --- */}
            <div className="relative mt-6 w-full h-[2px] bg-white/5 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#5e5ce6] to-[#3b82f6] animate-pulse-glow shadow-[0_0_25px_#5e5ce6]" />
            </div>
          </header>

          <div className="space-y-10 text-gray-300 text-xl md:text-2xl leading-relaxed max-w-4xl font-light">
            {/* --- EVERY TEXT BLOCK HAS A WHITE GLOW --- */}
            <p className="drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]">
              I’m a passionate <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">tech enthusiast and problem solver</span> who enjoys building real-world digital solutions. I love exploring modern technologies and transforming ideas into impactful applications.
            </p>

            <p className="drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]">
              Beyond development, I’m deeply interested in <span className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Artificial Intelligence, Machine Learning, and Data Structures & Algorithms</span>, constantly improving my problem-solving skills and exploring how intelligent systems can solve real-life challenges. My goal is to create solutions that are not only <span className="text-[#5e5ce6] font-medium drop-shadow-[0_0_8px_rgba(94,92,230,0.4)]">scalable and efficient</span>, but also innovative and meaningful.
            </p>

            {/* Professional Stats / Skills Section */}
            <div className="pt-10 border-t border-white/10 space-y-6">
              <div>
                <p className="text-white/90 font-mono text-lg tracking-widest uppercase mb-2 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                  3rd-Year B.Tech Student
                </p>
                <p className="text-[#5e5ce6] font-bold text-xl drop-shadow-[0_0_12px_rgba(94,92,230,0.4)]">
                  MERN Stack, AI/ML & DSA Enthusiast
                </p>
              </div>

              <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]">
                Skilled in <span className="text-white font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">C++, DSA, JavaScript, and the MERN stack</span>, with growing experience in <span className="text-white font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">Python, Machine Learning, and AI-based development.</span> Passionate about building impactful projects, solving complex problems, and continuously learning new technologies.
              </p>

              <div className="flex items-center gap-3 text-[#5e5ce6] font-medium text-xl italic drop-shadow-[0_0_12px_rgba(94,92,230,0.4)]">
                <span className="animate-bounce">⚡</span>
                <span>Actively seeking opportunities to learn, build, and grow.</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { 
            opacity: 0; 
            transform: translateX(-100%); 
            filter: blur(2px);
          }
          50% { 
            opacity: 1; 
            transform: translateX(0%); 
            filter: blur(0px);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutMe;