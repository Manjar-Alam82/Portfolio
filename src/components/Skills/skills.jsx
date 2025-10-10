import React from "react";
import {
  FaCss3Alt,
  FaGithubSquare,
  FaGitSquare,
  FaHtml5,
} from "react-icons/fa";
import "./skills.css";
import { TbBrandJavascript } from "react-icons/tb";
import { IoLogoReact } from "react-icons/io5";

function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, color: "rgb(255, 140, 0)" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "rgb(64, 64, 234)" },
    { name: "JavaScript", icon: <TbBrandJavascript />, color: "yellow" },
    { name: "React.js", icon: <IoLogoReact />, color: "white" },
    { name: "Git", icon: <FaGitSquare />, color: "rgb(151, 17, 144)" },
    { name: "Github", icon: <FaGithubSquare />, color: "rgb(216, 126, 216)" },
  ];

  return (
    <div className="cont-3">
      <h1 className="skill">SKILLS HUB</h1>

      <div className="skill-grid">
        {skills.map((item, index) => (
          <div key={index} className="skill-card" style={{ backgroundColor: item.color }}>
            <div className="skill-icon">{item.icon}</div>
            <p className="skill-name">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
