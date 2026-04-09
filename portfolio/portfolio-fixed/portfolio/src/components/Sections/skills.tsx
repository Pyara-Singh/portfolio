import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Skills.css";

type Skill = {
  name: string;
  logo: string;
};

type RowItem = {
  title: string;
  items: string[];
};

const SKILLS: Skill[] = [
  { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Go", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

const ROWS: RowItem[][] = [
  [
    { title: "Programming Languages", items: ["Python", "C", "C++", "Go"] },
    { title: "Web Technologies", items: ["HTML", "CSS", "JavaScript", "React", "Express", "Node.js"] },
    { title: "Databases & Tools", items: ["MySQL", "MongoDB", "Git"] },
    { title: "Frameworks & Libraries", items: ["React", "Express", "Node.js"] },
  ],
  [
    {
      title: "Core Concepts",
      items: ["Data Structures & Algorithms", "Machine Learning"],
    },
    {
      title: "Soft Skills",
      items: ["Teamwork", "Problem Solving", "Adaptability", "Communication"],
    },
  ],
];

type Positioned = {
  x: number;
  y: number;
  size: number;
};

export default function Skills(): React.ReactElement {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const circles = Array.from(stage.querySelectorAll<HTMLDivElement>(".skill-circle"));
    const rect = stage.getBoundingClientRect();
    const placed: Positioned[] = [];

    const isOverlapping = (x: number, y: number, size: number) =>
      placed.some((p) => {
        const dx = p.x - x;
        const dy = p.y - y;
        return Math.sqrt(dx * dx + dy * dy) < p.size / 2 + size / 2 + 200;
      });

    circles.forEach((circle) => {
      const size = circle.offsetWidth;
      let x = 0, y = 0, tries = 0;
      do {
        x = Math.random() * (rect.width - size - 20);
        y = Math.random() * (rect.height - size - 20);
        tries++;
      } while (isOverlapping(x, y, size) && tries < 150);

      placed.push({ x, y, size });
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      const dx = (Math.random() - 0.5) * 100;
      const dy = (Math.random() - 0.5) * 100;
      circle.animate(
        [{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }],
        { duration: 5000 + Math.random() * 2000, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }
      );
    });
  }, []);

  return (
    <section className="skills-container" id="skills">

      {/* Header */}
      <motion.div
        className="skills-header text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Section label */}
        <p className="text-sm font-medium text-white/40 uppercase tracking-widest mb-3">
          What I work with
        </p>
        {/* H2 heading */}
        <h2 className="text-3xl lg:text-4xl text-cyan-400 font-bold mb-3">My Skills</h2>
        <p className="text-gray-400 text-base max-w-xl mx-auto">
          ✨ Technical expertise blended — explore my core competencies below.
        </p>
      </motion.div>

      {/* Floating skill circles */}
      <motion.div
        className="skills-stage relative mx-auto mb-16"
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            whileHover={{
              scale: 1.3,
              boxShadow: "0 0 35px 10px rgba(0,255,255,0.6)",
              background: "rgba(0,255,255,0.12)",
            }}
          >
            <motion.img
              src={s.logo}
              alt={s.name}
              whileHover={{ rotate: [0, 6, -6, 0], transition: { duration: 0.5 } }}
            />
            <span>{s.name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills table */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((col, colIndex) => (
              <motion.div
                key={col.title}
                className="skill-box"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, delay: (rowIndex + colIndex) * 0.1 }}
              >
                {/* H3 for skill box titles */}
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <motion.li key={i} whileHover={{ x: 6, color: "#00ffc8" }}>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>

    </section>
  );
}
