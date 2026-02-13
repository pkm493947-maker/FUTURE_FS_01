import React from "react";
import SkillBar from "../components/SkillBar";

function Skills() {
  return (
    <div className="page">
      <h1>My Skills</h1>

      <SkillBar skill="HTML" level={90} />
      <SkillBar skill="CSS" level={80} />
      <SkillBar skill="JavaScript" level={75} />
      <SkillBar skill="React.js" level={70} />
      <SkillBar skill="Java" level={75} />
      <SkillBar skill="Python" level={70} />
      <SkillBar skill="Cybersecurity Basics" level={65} />
      <SkillBar skill="Networking" level={60} />
    </div>
  );
}

export default Skills;
