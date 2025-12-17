import React, { useEffect, useRef } from "react";
import "./about.css";
import teamdiscussion from "../../assets/dbm.jpg";
import teamworking from "../../assets/mdn.jpg";

function About() {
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
    <section className="about-section">
      {/* cursor glow */}
      <div className="cursor-glow" ref={glowRef}></div>

      {/* LEFT IMAGE */}
      <div className="about-left">
        <div className="red-box-left"></div>
        <img src={teamdiscussion} alt="Team discussion" />
      </div>

      {/* TEXT */}
      <div className="about-text">
        <h4>ABOUT ME</h4>

        <h1>
          I'm <span className="accent">Manjar</span> <br />
          Frontend <span className="accent">Developer</span>
        </h1>

        <h3>Based in India</h3>

        <p>
          Hi! My name is Manjar Alam. I am a Frontend developer and I’m very
          passionate and dedicated to my work.
        </p>

        <p>
          I specialize in building modern, animated and performance-focused
          web applications using React and latest UI techniques.
        </p>

        <button className="download-btn">Download CV ⬇</button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="about-right">
        <div className="red-box-right"></div>
        <img src={teamworking} alt="Team working" />
      </div>
    </section>
  );
}

export default About;
