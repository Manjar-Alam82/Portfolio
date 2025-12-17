import React, { useEffect, useRef } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { IoLogoReact } from "react-icons/io5";
import "./skills.css";

const skills = [
  { name: "HTML5", percent: 90, icon: <FaHtml5 /> },
  { name: "CSS3", percent: 85, icon: <FaCss3Alt /> },
  { name: "JavaScript", percent: 80, icon: <TbBrandJavascript /> },
  { name: "React.js", percent: 75, icon: <IoLogoReact /> },
  { name: "Git", percent: 70, icon: <FaGitAlt /> },
  { name: "GitHub", percent: 72, icon: <FaGithub /> },
];

function Skills() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    const moveGlow = (e) => {
      glow.style.background = `radial-gradient(
        200px at ${e.clientX}px ${e.clientY}px,
        rgba(56,189,248,0.22),
        transparent 90%
      )`;
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <section className="skills-section">
      {/* cursor glow */}
      <div className="cursor-glow" ref={glowRef}></div>

      <h1 className="skills-title">SKILLS</h1>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-badge" key={index}>
            <div className="badge-circle">
              <div
                className="progress-ring"
                style={{ "--percent": skill.percent }}
              />
              <div className="badge-icon">{skill.icon}</div>
            </div>

            <h3>{skill.percent}%</h3>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
