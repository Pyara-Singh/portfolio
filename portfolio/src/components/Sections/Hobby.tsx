import React from 'react';

const HobbiesSection = () => {
  const hobbies = [
    { name: "Listening to Music", icon: "🎧" },
    { name: "Photography", icon: "📷" },
    { name: "Gaming", icon: "🎮" },
    { name: "Sports & Fitness", icon: "🏀" },
  ];

  return (
    <section className="flex flex-col bg-[#030014] text-white p-10 font-sans min-h-screen">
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

      
    </section>
  );
};

export default HobbiesSection;  