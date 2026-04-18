import React from 'react';
import { motion, type Variants } from 'framer-motion';

// --- Type Definitions ---
interface DeveloperProfile {
  id: number;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  imageUrl: string;
  theme: {
    from: string;
    to: string;
    text: string;
    bgTag: string;
    borderTag: string;
  };
}

// --- Internal Data ---
const developerData: DeveloperProfile[] = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Computer Vision Engineer",
    bio: "Specializing in spatial-temporal reasoning and intelligent embedded systems.",
    skills: ["TensorFlow", "React", "OpenCV", "C++", "YOLOv8"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    theme: {
      from: "from-purple-600",
      to: "to-blue-600",
      text: "text-purple-400",
      bgTag: "bg-purple-900/30",
      borderTag: "border-purple-700/50",
    },
  },
  {
    id: 2,
    name: "Dr. Evelyn Reed",
    role: "Medical Imaging AI Lead",
    bio: "Applying deep learning to accelerate diagnostic accuracy in radiology workflows.",
    skills: ["PyTorch", "DICOM", "U-Net", "Keras", "Segment Anything"],
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    theme: {
      from: "from-cyan-500",
      to: "to-emerald-500",
      text: "text-cyan-400",
      bgTag: "bg-cyan-900/30",
      borderTag: "border-cyan-700/50",
    },
  },
  {
    id: 3,
    name: "Marcus Chen",
    role: "MLOps / AV Engineer",
    bio: "Building robust deployment pipelines for real-time perception models in autonomous vehicles.",
    skills: ["Docker", "Kubernetes", "AWS Sagemaker", "TensorRT", "Python"],
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    theme: {
      from: "from-amber-500",
      to: "to-red-600",
      text: "text-amber-400",
      bgTag: "bg-amber-900/30",
      borderTag: "border-amber-700/50",
    },
  },
];

// --- Framer Motion Animation Variants ---

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  hover: {
    y: -12,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
};

const glowVariants: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 0.5,
    scale: 1.1,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
};

// --- Sub-Component: Individual Card ---
const FramerMotionCard: React.FC<{ dev: DeveloperProfile }> = ({ dev }) => {
  return (
    <motion.div
      variants={cardVariants}
      whileHover="hover"
      className="relative group w-full max-w-sm rounded-2xl bg-gray-900 p-8 border border-gray-800 shadow-2xl overflow-hidden cursor-pointer"
    >
      {/* Background Ambient Glow */}
      <motion.div
        variants={glowVariants}
        initial="initial"
        className={`absolute -inset-0.5 bg-gradient-to-r ${dev.theme.from} ${dev.theme.to} rounded-2xl blur-xl z-0 pointer-events-none`}
      />

      <div className="relative flex flex-col items-center z-10">
        {/* Profile Image */}
        <div className={`w-24 h-24 rounded-full bg-gradient-to-tr ${dev.theme.from} ${dev.theme.to} p-1 mb-5 shadow-lg`}>
          <img
            src={dev.imageUrl}
            alt={dev.name}
            className="w-full h-full rounded-full object-cover border-2 border-gray-900"
          />
        </div>

        {/* Title & Info */}
        <h2 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${dev.theme.from} ${dev.theme.to} mb-1 text-center`}>
          {dev.name}
        </h2>
        <p className="text-gray-400 text-xs mb-5 uppercase tracking-widest font-semibold text-center">
          {dev.role}
        </p>

        <p className="text-gray-300 text-center text-sm mb-6 leading-relaxed h-16 line-clamp-3">
          {dev.bio}
        </p>

        {/* Skill Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 h-20 content-start">
          {dev.skills.map((skill, index) => (
            <span
              key={index}
              className={`px-3 py-1 text-xs font-medium ${dev.theme.text} ${dev.theme.bgTag} border ${dev.theme.borderTag} rounded-full`}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full py-2.5 rounded-lg bg-gradient-to-r ${dev.theme.from} ${dev.theme.to} text-white font-bold tracking-wide shadow-lg`}
        >
          View Portfolio
        </motion.button>
      </div>
    </motion.div>
  );
};

// --- Main Exported Section ---
const DeveloperCardsSection: React.FC = () => {
  return (
    <section className="bg-gray-950 py-20 px-4 min-h-screen flex flex-col items-center justify-center">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="flex flex-wrap items-center justify-center gap-10 max-w-7xl mx-auto"
      >
        {developerData.map((dev) => (
          <FramerMotionCard key={dev.id} dev={dev} />
        ))}
      </motion.div>
    </section>
  );
};

export default DeveloperCardsSection;