import React from 'react';

const HobbiesSection = () => {
  const hobbies = [
    { name: "Listening to Music", icon: "🎧" },
    { name: "Photography", icon: "📷" },
    { name: "Gaming", icon: "🎮" },
    { name: "Sports & Fitness", icon: "🏀" },
  ];

  return (
    <section className="flex flex-col bg-black text-white p-10 font-sans min-h-screen">
      {/* Title */}
      <h1 className="text-4xl font-semibold mb-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
        Hobbies
      </h1>

      {/* Hobbies Row */}
      <div className="flex flex-wrap gap-4 mb-12">
        {hobbies.map((hobby, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 bg-[#0a0a15] px-8 py-5 rounded-2xl 
                       border border-white/10 cursor-pointer
                       transition-all duration-300 ease-out
                       hover:scale-110 hover:border-[#e21111] hover:shadow-[0_0_20px_rgba(94,92,230,0.2)]
                       group"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              {hobby.icon}
            </span>
            <span className="text-lg font-medium text-gray-300 group-hover:text-white transition-colors">
              {hobby.name}
            </span>
          </div>
        ))}
      </div>

      {/* Content Display Div (h-90) */}
      <div className="w-full h-90 bg-[#0a0a0f] border border-white/5 rounded-3xl 
                      flex items-center justify-center relative overflow-hidden shadow-2xl">
        {/* Subtle background glow inside the div */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#5e5ce6]/10 blur-[100px] rounded-full" />
        
        <p className="text-gray-500 text-xl font-light italic drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
          Select a hobby to see more details...
        </p>
      </div>
    </section>
  );
};

export default HobbiesSection;  