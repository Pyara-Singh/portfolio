import React from 'react';

interface DeveloperProps {
  name?: string;
  role?: string;
  bio?: string;
  skills?: string[];
  imageUrl?: string;
}

// We set default values directly in the destructuring
const DeveloperCard: React.FC<DeveloperProps> = ({ 
  name = "Your Name", 
  role = "Computer Vision Engineer", 
  bio = "Specializing in spatial-temporal video understanding and causal reasoning in AI models.", 
  skills = ["TensorFlow", "Keras", "OpenCV", "YOLOv8", "React"], 
  imageUrl = "https://via.placeholder.com/150" 
}) => {
  return (
    <div className="flex items-center justify-center p-6 bg-gray-950">
      
      {/* Card Container */}
      <div className="relative group w-full max-w-sm rounded-2xl bg-gray-900 p-8 border border-gray-800 shadow-2xl overflow-hidden transition-all duration-300 hover:scale-105">
        
        {/* Ambient Hover Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

        <div className="relative flex flex-col items-center z-10">
          
          {/* Avatar Ring */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 p-1 mb-5 shadow-lg">
            <img
              src={imageUrl}
              alt={`${name} Avatar`}
              className="w-full h-full rounded-full object-cover border-2 border-gray-900"
            />
          </div>

          {/* Name & Role */}
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-1 text-center">
            {name}
          </h2>
          <p className="text-gray-400 text-xs mb-5 uppercase tracking-widest font-semibold text-center">
            {role}
          </p>

          {/* Bio */}
          <p className="text-gray-300 text-center text-sm mb-6 leading-relaxed">
            {bio}
          </p>

          {/* Skill Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {skills.map((skill, index) => (
              <span 
                key={index}
                className="px-3 py-1 text-xs font-medium text-purple-300 bg-purple-900/30 border border-purple-700/50 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.15)]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Call to Action */}
          <button className="w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold tracking-wide hover:from-purple-500 hover:to-blue-500 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            View Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperCard;