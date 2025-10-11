import React, { useState } from "react";
import "./project.css";
import project1 from "../../assets/pro2.png"
import project2 from "../../assets/project1.png"
import project3 from "../../assets/pro3.png"
import project4 from "../../assets/pro4.png"

function Project() {
  const [selectedImage, setSelectedImage] = useState(null);

const projects = [
  { id: 1, img: project1, title: "Portfolio Website" },
  { id: 2, img: project2, title: "E-commerce UI" },
  { id: 3, img: project3, title: "Weather App" },
  { id: 4, img: project4, title: "Restaurant Landing Page" },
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
