import { Download, MapPin, Mail, Phone, Cpu } from "lucide-react";

const Resume = () => {
  return (
    <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-start py-100 px-8">
      {/* Title */}
      <h1 className="text-7xl font-bold mb-12 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        My Resume
      </h1>
 
      {/* Download Button */}
      <button className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all duration-150 text-white font-medium px-10 py-5 text-2xl rounded-full mb-16 cursor-pointer">
        <Download size={26} />
        Download Resume
      </button>
 
      {/* Card */}
      <div className="w-full max-w-7xl border-white/20 border-2 bg-[#1E1E2DA6] rounded-3xl px-12 py-14 text-center">
        {/* Name */}
        <h2 className="text-6xl font-bold text-white mb-6">Pyara Singh</h2>
 
        {/* Meta */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="flex items-center gap-3 text-gray-300 text-2xl">
            <Cpu size={22} className="text-purple-400" />
            <span>B.Tech</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300 text-2xl">
            <MapPin size={22} className="text-red-400" />
            <span>Faridabad, India</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300 text-2xl">
            <Mail size={22} className="text-orange-400" />
            <a
              href="mailto:singhpyara1999@gmail.com"
              className="hover:text-white transition-colors"
            >
              singhpyara1999@gmail.com
            </a>
            <span className="text-white">|</span>
            <Phone size={27} className="text-green-400" />
            <span>+91-70421 90100</span>
          </div>
        </div>
    
        {/* Bio */}
        <p className="text-white text-2xl leading-relaxed max-w-4xl mx-auto">
          Competitive programmer with strong problem-solving skills and a solid foundation in Data Structures & Algorithms. Experienced with the MERN stack and familiar with Machine Learning concepts, focused on building efficient and scalable solutions.
        </p>
      </div>
    </div>
  );
};

export default Resume;