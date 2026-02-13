import React from "react";

function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <p><b>Tech:</b> {tech}</p>

      <div className="project-buttons">
        <a href={github} target="_blank" rel="noreferrer" className="btn">
          GitHub
        </a>

        <a href={demo} target="_blank" rel="noreferrer" className="btn">
          Live Demo
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
