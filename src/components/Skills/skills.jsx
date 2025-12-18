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
  { name: "HTML5", percent: 90, icon: <FaHtml5 />, color: "#e34f26" },
  { name: "CSS3", percent: 85, icon: <FaCss3Alt />, color: "#1572b6" },
  { name: "JavaScript", percent: 80, icon: <TbBrandJavascript />, color: "#f7df1e" },
  { name: "React.js", percent: 75, icon: <IoLogoReact />, color: "#61dafb" },
  { name: "Git", percent: 70, icon: <FaGitAlt />, color: "#f05032" },
  { name: "GitHub", percent: 72, icon: <FaGithub />, color: "#ffffff" },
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
              <div
                className="badge-icon"
                style={{
                  color: skill.color,
                  filter: "drop-shadow(0 0 10px rgba(0,0,0,0.4))",
                }}
              >
                {skill.icon}
              </div>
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
