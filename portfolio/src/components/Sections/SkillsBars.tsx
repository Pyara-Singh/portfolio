import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./SkillsBars.css";

const topRowCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", percentage: 95 },
      { name: "C", percentage: 80 },
      { name: "C++", percentage: 85 },
      { name: "Java", percentage: 70 },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML", percentage: 95 },
      { name: "CSS", percentage: 90 },
      { name: "JavaScript", percentage: 85 },
      { name: "React", percentage: 80 },
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      { name: "MySQL", percentage: 80 },
      { name: "MongoDB", percentage: 75 },
      { name: "Git", percentage: 85 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "TensorFlow", percentage: 70 },
      { name: "PyTorch", percentage: 75 },
      { name: "OpenCV", percentage: 80 },
    ],
  },
];

const bottomRowCategories = [
  {
    title: "Core Concepts",
    skills: [
      { name: "Data Structures & Algorithms", percentage: 95 },
      { name: "Machine Learning", percentage: 90 },
      { name: "Deep Learning", percentage: 88 },
      { name: "YOLO Object Detection", percentage: 80 },
      { name: "Explainable AI (XAI)", percentage: 75 },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Teamwork", percentage: 90 },
      { name: "Problem Solving", percentage: 95 },
      { name: "Creativity", percentage: 92 },
      { name: "Adaptability", percentage: 88 },
      { name: "Communication", percentage: 85 },
    ],
  },
];

function AnimatedBar({ percentage }: { percentage: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div className="progress-track" ref={ref}>
      <motion.div
        className="progress-fill"
        initial={{ width: 0 }}
        animate={inView ? { width: `${percentage}%` } : { width: 0 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
    </div>
  );
}

const renderCard = (category: any, cardIndex: number) => (
  <motion.div
    className="skills-card-wrapper"
    key={category.title}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: cardIndex * 0.1 }}
  >
    <div className="skills-card">
      <h2 className="skills-header">{category.title}</h2>
      <div className="skills-list">
        {category.skills.map((skill: any, i: number) => (
          <motion.div
            key={skill.name}
            className="skill-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
          >
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.percentage}%</span>
            </div>
            <AnimatedBar percentage={skill.percentage} />
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

const SkillsBars: React.FC = () => {
  return (
    <div className="Skills-section">
      <div className="skills-grid-container">
        <div className="skills-row-top">
          {topRowCategories.map((cat, i) => renderCard(cat, i))}
        </div>
        <div className="skills-row-bottom">
          {bottomRowCategories.map((cat, i) => renderCard(cat, i))}
        </div>
      </div>
    </div>
  );
};

export default SkillsBars;
