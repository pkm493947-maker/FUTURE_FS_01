import React from "react";

function Resume() {
  return (
    <div className="page">
      <h1>Resume</h1>

      <h2>Education</h2>
      <ul>
        <li>BE CSE (6th Semester)</li>
      </ul>

      <h2>Certifications</h2>
      <ul>
        <li>Machine Learning Certification - Intellipaat</li>
        <li>Logistic Regression Certification</li>
      </ul>

      <h2>Download Resume</h2>
      <a href="/resume.pdf" download className="btn">
        Download PDF
      </a>
    </div>
  );
}

export default Resume;
