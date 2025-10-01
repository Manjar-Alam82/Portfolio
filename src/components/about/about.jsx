import './About.css';

function About() {
  return (
    <div id='about' className="about-container">
      {/* Left - Image */}
      <div className="about-left">
        <img src="/profile.jpg" alt="Profile" />
      </div>

      {/* Right - Text */}
      <div className="about-right">
        <h2>About Me</h2>
        <p>
          Hi, I'm Manjar Alam — a passionate developer who loves building
          modern web applications with React, Node.js, and creative UI designs.
        </p>
        <p>
          I enjoy solving problems and continuously improving my coding skills.
        </p>
        <button className="about-btn">Download CV</button>
      </div>
    </div>
  );
}

export default About;
