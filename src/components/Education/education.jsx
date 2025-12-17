import React, { useEffect, useRef } from "react";
import "./education.css";

function Education() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    const moveGlow = (e) => {
      glow.style.background = `radial-gradient(
        200px at ${e.clientX}px ${e.clientY}px,
        rgba(12,180,143,0.22),
        transparent 90%
      )`;
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <section className="education-section">
      {/* cursor glow */}
      <div className="cursor-glow" ref={glowRef}></div>

      <h2 className="education-title">My Education</h2>

      <div className="education-grid">
        {/* Card 1 */}
        <div className="education-card">
          <h3>Madhusudan Sah S/H Dhuriyani, Katihar</h3>
          <p className="edu-degree">(BSEB) Class 10th</p>
          <p>Feb 2019 – Feb 2020</p>
          <p>
            Percentage: <strong>62%</strong>
          </p>
          <p className="edu-desc">
            I completed my class 10th high school education at Madhusudan Sah
            S/H Dhuriyani, Katihar (Bihar).
          </p>
        </div>

        {/* Card 2 */}
        <div className="education-card">
          <h3>Marwari Inter College, Katihar</h3>
          <p className="edu-degree">ICOM: (12th) Commerce</p>
          <p>Feb 2020 – Feb 2022</p>
          <p>
            Percentage: <strong>67%</strong>
          </p>
          <p className="edu-desc">
            I completed my class 12th education at Marwari Inter College,
            Katihar (Bihar).
          </p>
        </div>

        {/* Card 3 */}
        <div className="education-card">
          <h3>Dev Bhoomi Uttarakhand University, Dehradun</h3>
          <p className="edu-degree">
            BCA – Bachelor of Computer Application
          </p>
          <p>Aug 2022 – Jul 2025</p>
          <p>
            Grade: <strong>B+</strong>
          </p>
          <p className="edu-desc">
            I completed my BCA with a focus on front-end web development,
            gaining practical skills in designing and developing user-friendly
            interfaces. I’m eager to apply my knowledge to build engaging
            applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;
