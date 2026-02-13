import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="page">
      <motion.div
        className="hero"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Hello, I'm Mamatha 👩‍💻</h1>
        <h2>Computer Science Engineering Student|Tech Enthusiast </h2>
        <p>
          Welcome to my portfolio website. Here you can explore my skills,
          projects, resume and contact details.
        </p>

        <a href="/resume.pdf" download className="btn">
          📄 Download Resume
        </a>
      </motion.div>
    </div>
  );
}

export default Home;
