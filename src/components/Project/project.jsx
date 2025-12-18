import React, { useState } from "react";
import "./project.css";

import project1 from "../../assets/pro2.png";
import project2 from "../../assets/project1.png";
import project3 from "../../assets/pro3.png";
import project4 from "../../assets/pro4.png";

 function Projects() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const projects = [
    {
      title: "Portfolio Website",
      short: "Personal portfolio using React",
      full: "Complete modern portfolio built using React, responsive layout and clean UI.",
      img: project1,
    },
    {
      title: "E-commerce UI",
      short: "Frontend shopping UI",
      full: "E-commerce UI with product cards, cart layout and responsive design.",
      img: project2,
    },
    {
      title: "Weather App",
      short: "Live weather application",
      full: "Weather app fetching real-time data using API with clean UI.",
      img: project3,
    },
    {
      title: "Restaurant Website",
      short: "Landing page design",
      full: "Modern restaurant landing page with hero section and menu layout.",
      img: project4,
    },
  ];

  return (
    <>
      <section className="project-section">
        <h2 className="project-title">MY PROJECTS</h2>

        <div className="project-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <img src={p.img} alt={p.title} />

              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.short}</p>

                <button
                  className="details-btn"
                  onClick={() => {
                    setActive(p);
                    setOpen(true);
                  }}
                >
                  More Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {open && (
        <div className="modal-bg" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{active.title}</h2>
            <p>{active.full}</p>

            <div className="modal-actions">
              <button className="action-btn">Live Project</button>
              <button className="action-btn">GitHub</button>
            </div>

            <button className="close-btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default Projects