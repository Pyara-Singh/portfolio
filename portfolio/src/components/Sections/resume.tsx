import { motion } from "framer-motion";
import { Download, MapPin, Mail, Phone, Cpu } from "lucide-react";

const Resume = () => {
  return (
    <div id="resume" className="min-h-screen bg-[#030014] flex flex-col items-center justify-start py-100 px-8">

      <motion.h1
        className="text-7xl font-bold mb-12 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        My Resume
      </motion.h1>

      <motion.button
        className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white font-medium px-10 py-5 text-2xl rounded-full mb-16 cursor-pointer"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(147,51,234,0.6)" }}
        whileTap={{ scale: 0.95 }}
      >
        <Download size={26} />
        Download Resume
      </motion.button>

      <motion.div
        className="w-full max-w-7xl border-white/20 border-2 bg-[#1E1E2DA6] rounded-3xl px-12 py-14 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.h2
          className="text-6xl font-bold text-white mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Pyara Singh
        </motion.h2>

        <motion.div
          className="flex flex-col items-center gap-3 mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } },
          }}
        >
          {[
            { Icon: Cpu, color: "text-purple-400", text: "B.Tech" },
            { Icon: MapPin, color: "text-red-400", text: "Faridabad, India" },
          ].map(({ Icon, color, text }, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="flex items-center gap-3 text-gray-300 text-2xl"
            >
              <Icon size={22} className={color} />
              <span>{text}</span>
            </motion.div>
          ))}
          <motion.div
            variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
            className="flex items-center gap-3 text-gray-300 text-2xl"
          >
            <Mail size={22} className="text-orange-400" />
            <a href="mailto:singhpyara1999@gmail.com" className="hover:text-white transition-colors">
              singhpyara1999@gmail.com
            </a>
            <span className="text-white">|</span>
            <Phone size={27} className="text-green-400" />
            <span>+91-70421 90100</span>
          </motion.div>
        </motion.div>

        <motion.p
          className="text-white text-2xl leading-relaxed max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          Competitive programmer with strong problem-solving skills and a solid foundation in Data Structures & Algorithms. Experienced with the MERN stack and familiar with Machine Learning concepts, focused on building efficient and scalable solutions.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Resume;
