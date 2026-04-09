import React from 'react';

const HobbiesSection = () => {
  const hobbies = [
    { name: "Listening to Music", icon: "🎧" },
    { name: "Photography", icon: "📷" },
    { name: "Gaming", icon: "🎮" },
    { name: "Sports & Fitness", icon: "🏀" },
  ];

  return (
    <section className="flex flex-col bg-black text-white px-10 lg:px-24 py-16 font-sans min-h-screen">

      {/* Section label */}
      <p className="text-sm font-medium text-white/40 uppercase tracking-widest mb-3">
        Beyond the code
      </p>

      {/* H2 heading */}
      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
        Hobbies
      </h2>

      {/* Hobby cards */}
      <div className="flex flex-wrap gap-4 mb-12">
        {hobbies.map((hobby, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-[#0a0a15] px-6 py-4 rounded-2xl
                       border border-white/10 cursor-pointer
                       transition-all duration-300 ease-out
                       hover:scale-105 hover:border-red-500 hover:shadow-[0_0_20px_rgba(94,92,230,0.2)]
                       group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">
              {hobby.icon}
            </span>
            <span className="text-base font-medium text-gray-300 group-hover:text-white transition-colors">
              {hobby.name}
            </span>
          </div>
        ))}
      </div>

      {/* Content display area */}
      <div className="w-full h-72 bg-[#0a0a0f] border border-white/5 rounded-3xl
                      flex items-center justify-center relative overflow-hidden shadow-2xl">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#5e5ce6]/10 blur-[100px] rounded-full" />
        <p className="text-gray-500 text-base font-light italic">
          Select a hobby to see more details...
        </p>
      </div>

    </section>
  );
};

export default HobbiesSection;
