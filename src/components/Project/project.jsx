import React, { useState } from "react";
import "./project.css";

function Project() {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    { id: 1, img: "src/assets/pro2.png", title: "Portfolio Website" },
    { id: 2, img: "src/assets/project1.png", title: "E-commerce UI" },
    { id: 3, img: "src/assets/pro3.png", title: "Weather App" },
    { id: 4, img: "src/assets/pro4.png", title: "Restaurant Landing Page" },
  ];

  return (
    <div className="project-section">
      <h2 className="project-title">My Projects</h2>

      {/* Grid Layout */}
      <div className="project-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => setSelectedImage(project)}
          >
            <img src={project.img} alt={project.title} />
            <div className="project-overlay">
              <h4>{project.title}</h4>
              <p>Click to view</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.img} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
            <button className="close-btn" onClick={() => setSelectedImage(null)}>
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;
