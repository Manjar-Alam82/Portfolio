import React from "react";
import "./about.css";
import teamdiscussion from "../../assets/dbm.jpg"
import teamworking from "../../assets/mdn.jpg"
function About() {
  return (
    <section className="about-section">
      {/* Left Image with Red Shape */}
      <div className="about-left">
        <div className="red-box-left"></div>
        <img src={teamdiscussion} alt="Team discussion" />
      </div>

      {/* Text Content */}
      <div className="about-text">
        <h4>About Me</h4>
        <h1>
          I'm <span className="red-text">Manjar</span> <br />
          Frontend <span className="red-text">Developer</span>
        </h1>
        <h3>Based in India</h3>

        <p>
          Hi! My name is Manjar Alam. I am a Frontend developer and I’m very
          passionate and dedicated to my work.
        </p>
        <p>
          With years of experience as a professional Frontend developer and web designer,
          I’ve acquired the skills and knowledge necessary to make your project
          a success.
        </p>

        <button className="download-btn">Download CV ⬇</button>
      </div>

      {/* Right Image with Red Background */}
      <div className="about-right">
        <div className="red-box-right"></div>
        <img src={teamworking} alt="Team working" />
      </div>
    </section>
  );
}

export default About;
