import React from "react";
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

const SkillsBars: React.FC = () => {
  // A helper function so we don't repeat the card HTML multiple times
  const renderCard = (category: any) => (
    <div className="skills-card-wrapper" key={category.title}>
      <div className="skills-card">
        <h2 className="skills-header">{category.title}</h2>
        <div className="skills-list">
          {category.skills.map((skill: any) => (
            <div key={skill.name} className="skill-item">
              <div className="skill-info">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.percentage}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="Skills-section">
      <div className="skills-grid-container">
        
        {/* Top Row: 4 smaller cards */}
        <div className="skills-row-top">
          {topRowCategories.map(renderCard)}
        </div>

        {/* Bottom Row: 2 wider cards */}
        <div className="skills-row-bottom">
          {bottomRowCategories.map(renderCard)}
        </div>

      </div>
    </div>
  );
};

export default SkillsBars;