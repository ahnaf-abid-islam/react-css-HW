import React from "react";
import "./External.css";

function Resume() {
  return (
    <div className="resume-container">
      {/* Header */}
      <header className="resume-header">
        <h1 className="resume-name">Ahnaf Abid Islam</h1>
        <p className="resume-title">
          Full-Stack Developer | Problem Solver | Student
        </p>
      </header>

      {/* About */}
      <section className="resume-section">
        <h2>About Me</h2>
        <p>
          I'm a passionate developer who loves creating efficient solutions,
          building projects with clean code, and constantly learning new
          technologies. I enjoy problem solving, teamwork, and bringing ideas to
          life with code.
        </p>
      </section>

      {/* Skills */}
      <section className="resume-section">
        <h2>Skills</h2>
        <div className="skills-grid">
          {["JavaScript", "React.js", "Python", "CSS", "Node.js", "Git/GitHub"].map((skill, i) => (
            <div key={i} className="skill-box">{skill}</div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="resume-section">
        <h2>Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>Pathfinding Robot</h3>
            <p>
              Built a robot using Arduino and sensors to navigate obstacles using
              pathfinding algorithms.
            </p>
          </div>
          <div className="project-card">
            <h3>The Bottle Fighters (Game)</h3>
            <p>
              A fun fighting game where players battle using bottles as weapons,
              coded with creativity and logic.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer className="resume-footer">
        <h2>Get in Touch</h2>
        <div className="contact-links">
          <a href="#">📧 Email</a>
          <a href="#" target="#" rel="noreferrer">
            💻 GitHub
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            🔗 LinkedIn
          </a>
        </div>
        <p>© {new Date().getFullYear()} Ahnaf Abid Islam</p>
      </footer>
    </div>
  );
}

export default Resume;
