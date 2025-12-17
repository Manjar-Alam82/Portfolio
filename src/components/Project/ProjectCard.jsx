import React from "react";

function ProjectCard({ img, title, desc, onOpen }) {
  return (
    <div className="project-card">
      <img src={img} alt={title} />

      <div className="card-content">
        <h3>{title}</h3>
        <p>{desc}</p>

        <button className="details-btn" onClick={onOpen}>
          More Details
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
