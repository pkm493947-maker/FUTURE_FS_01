import React from "react";

function SkillBar({ skill, level }) {
  return (
    <div className="skill-bar">
      <p>{skill}</p>
      <div className="bar">
        <div className="fill" style={{ width: `${level}%` }}>
          {level}%
        </div>
      </div>
    </div>
  );
}

export default SkillBar;
