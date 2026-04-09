import { Download, MapPin, Mail, Phone, Cpu } from "lucide-react";

const Resume = () => {
  return (
    <div id="resume" className="min-h-screen bg-black flex flex-col items-center justify-center py-24 px-6 lg:px-16">

      {/* Section label */}
      <p className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">
        My credentials
      </p>

      {/* H2 heading */}
      <h2 className="text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent text-center">
        My Resume
      </h2>

      {/* Download Button */}
      <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all duration-150 text-white font-medium px-8 py-3 text-base rounded-full mb-12 cursor-pointer">
        <Download size={18} />
        Download Resume
      </button>

      {/* Resume Card */}
      <div className="w-full max-w-4xl border border-white/20 bg-[#1E1E2DA6] rounded-3xl px-8 lg:px-14 py-10 text-center">

        {/* Name — H3 inside card */}
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-5">Pyara Singh</h3>

        {/* Meta info */}
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="flex items-center gap-2 text-gray-300 text-base">
            <Cpu size={16} className="text-purple-400" />
            <span>B.Tech</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-base">
            <MapPin size={16} className="text-red-400" />
            <span>Faridabad, India</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-2 text-gray-300 text-base">
            <Mail size={16} className="text-orange-400" />
            <a
              href="mailto:singhpyara1999@gmail.com"
              className="hover:text-white transition-colors"
            >
              singhpyara1999@gmail.com
            </a>
            <span className="text-white/40">|</span>
            <Phone size={16} className="text-green-400" />
            <span>+91-70421 90100</span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-300 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
          Competitive programmer with strong problem-solving skills and a solid foundation in Data Structures & Algorithms. Experienced with the MERN stack and familiar with Machine Learning concepts, focused on building efficient and scalable solutions.
        </p>

      </div>
    </div>
  );
};

export default Resume;
