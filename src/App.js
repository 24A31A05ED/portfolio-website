import "./App.css";

function App() {
  return (
    <div className="container">

      <nav className="navbar">
        <h2>Portfolio</h2>

        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Kantamsetti Yamini Lakshmi</h1>

        <h2>Student | Full Stack Developer Learner</h2>

        <p>
          Currently learning Full Stack Development with React,
          Node.js, MongoDB, and backend technologies.
        </p>
      </header>

      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          I am a student and aspiring Full Stack Developer
          passionate about web development, programming,
          and problem solving. Currently, I am learning
          React.js and backend technologies while building projects.
        </p>
      </section>

      <section className="section" id="skills">
        <h2>Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>DBMS</span>
          <span>C</span>
          <span>GitHub</span>
          <span>Python</span>
        </div>
      </section>

      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Portfolio Website</h3>

          <p>
            Personal portfolio built using React.js
          </p>
        </div>

        <div className="project-card">
          <h3>Cyber Security Project</h3>

          <p>
            Cyber security research project focusing
            on threat detection.
          </p>
        </div>
        <div className="project-card">
    <h3>Career Guidance System</h3>

    <p>
      Career guidance project designed to help students
      explore career paths, skills, and learning opportunities.
    </p>
  </div>

  <div className="project-card">
    <h3>Medical Shop Billing Management System</h3>

    <p>
      Billing management system for medical shops to
      manage medicines, customer billing, and inventory records.
    </p>
  </div>
      </section>
      <section className="section" id="certifications">
  <h2>Certifications</h2>

  <div className="project-card">
    <h3>NPTEL Programming in Java</h3>

    <p>
      Completed the NPTEL certification course on
      Programming in Java with a consolidated score
      of 92% and earned a Golden Badge.
    </p>
  </div>

  <div className="project-card">
    <h3>Python for Beginners</h3>

    <p>
      Successfully completed the Python for Beginners
      certification course.
    </p>
  </div>

  <div className="project-card">
    <h3>Google AI/ML Virtual Internship</h3>

    <p>
      Completed the Google AI/ML Virtual Internship
      offered through EduSkills Foundation.
    </p>
  </div>

  <div className="project-card">
    <h3>IM1B Green Internship</h3>

    <p>
      Received certificate of completion for successfully
      completing the IM1B Green Internship.
    </p>
  </div>

  <div className="project-card">
    <h3>National Level Workshop</h3>

    <p>
      Participated in the national-level workshop on
      Application Development with AI and Essential Skills.
    </p>
  </div>
</section>

      <section className="section" id="contact">
        <h2>Contact</h2>

        <p>
          Email:
          yaminilakshmikantamsetti@gmail.com
        </p>

        <p>
          LinkedIn:
          <a
            href="https://www.linkedin.com/in/yaminikantamsetti6229b732a"
            target="_blank"
            rel="noreferrer"
          >
            Visit Profile
          </a>
        </p>
        <p>
  GitHub:
  <a
    href="https://github.com/24A31A05ED"
    target="_blank"
    rel="noreferrer"
  >
    Visit GitHub
  </a>
</p>
<p>
  <a href="/resume.pdf" download>
    Download Resume
  </a>
</p>
      </section>

    </div>
  );
}

export default App;