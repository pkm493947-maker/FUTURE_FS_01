import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "Portfolio Website",
      category: "Web",
      description: "Personal portfolio website using React.",
      tech: "React, CSS, Node.js",
      github: "https://github.com/",
      demo: "https://example.com/"
    },
    {
      title: "Customer Churn Prediction",
      category: "AI",
      description: "Predict churn using ML models like ANN, SVM.",
      tech: "Python, ML, ANN",
      github: "https://github.com/",
      demo: "https://example.com/"
    },
    {
      title: "Cybersecurity Threat Detection",
      category: "Cybersecurity",
      description: "Detect suspicious activity using logs.",
      tech: "Python, Networking",
      github: "https://github.com/",
      demo: "https://example.com/"
    }
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="page">
      <h1>Projects</h1>

      <div className="filter-buttons">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Web")}>Web</button>
        <button onClick={() => setFilter("AI")}>AI</button>
        <button onClick={() => setFilter("Cybersecurity")}>Cybersecurity</button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
