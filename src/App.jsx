import { useEffect } from "react";

const experiences = [
  {
    title: "Python Coding Tutor",
    place: "Current",
    description: "Teach Python through practical exercises and help students build confidence with programming concepts.",
  },
  {
    title: "English Tutor",
    place: "Current",
    description: "Help students strengthen their English skills through clear explanations and guided practice.",
  },
  {
    title: "AI Evaluator",
    place: "Previous experience",
    description: "Evaluated AI outputs and contributed to improving the quality and usefulness of AI systems.",
  },
];

const projects = [
  {
    title: "Adaptive Traffic Signal Control",
    description: "A computer vision project exploring vehicle detection and adaptive traffic signal decisions, including emergency vehicle prioritization.",
    tags: ["YOLOv8", "Python", "OpenCV"],
    href: "#",
  },
  {
    title: "AI Exam Invigilator",
    description: "An AI-assisted examination monitoring project designed to observe student behavior and flag potentially suspicious activity.",
    tags: ["Qwen3-VL", "Python", "Computer Vision"],
    href: "#",
  },
  {
    title: "Sign Language Translator",
    description: "A computer vision project that recognizes hand gestures and translates them into understandable output.",
    tags: ["Python", "MediaPipe", "Computer Vision"],
    href: "#",
  },
  {
    title: "Gym Tracker",
    description: "A mobile app for tracking workouts, body metrics, and daily nutrition.",
    tags: ["Flutter", "Firebase", "Firestore"],
    href: "https://github.com/Juan1ee/Gym-Tracker",
  },
  {
    title: "Kost Management",
    description: "A mobile app for managing rooms, tenants, payments, expenses, and operational records.",
    tags: ["Flutter", "Firebase", "Firestore"],
    href: "#",
  },
];

const skillGroups = [
  { title: "Programming", tags: ["Python", "JavaScript", "HTML", "CSS", "Dart"] },
  { title: "AI & Computer Vision", tags: ["Machine Learning", "YOLOv8", "OpenCV", "MediaPipe"] },
  { title: "Mobile Development", tags: ["Flutter", "Firebase", "Firestore"] },
  { title: "AI & LLM", tags: ["Qwen3-VL", "Hugging Face", "AI Evaluation", "Data Annotation"] },
];

function SectionLabel({ number, children }) {
  return <div className="section-label">{number} — {children}</div>;
}

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a href="#home" className="logo">JUAN<span>.</span></a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="/CV%20JUANNNNNNN.pdf" className="nav-cv" download>Download CV</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">AI &amp; IT INTERN CANDIDATE</div>
        <h1>Build.<br />Learn.<br /><span>Teach.</span></h1>
        <p>I'm Juan, a student at Raffles Design Institute Jakarta with experience in AI evaluation, academic AI projects, and teaching Python and English. I'm looking for opportunities in AI or IT.</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Projects <span>→</span></a>
          <a href="#contact" className="btn btn-secondary">Let's Talk</a>
        </div>
      </div>
      <div className="hero-image" aria-label="Profile photo placeholder">
        <div className="profile-glow" />
        <div className="profile-circle"><img src="/assets/profile.png" alt="Juan" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <SectionLabel number="01">ABOUT ME</SectionLabel>
      <div className="about-grid">
        <h2>Curious by nature,<br /><span>always learning.</span></h2>
        <div className="about-text">
          <p>I'm a student at Raffles Design Institute Jakarta, whose main campus is in Johor Bahru, Malaysia. I'm open to internship opportunities in artificial intelligence and other areas of information technology.</p>
          <p>I enjoy exploring how AI systems are trained, including the architecture behind training workflows. At Raffles, I've worked on multiple projects related to artificial intelligence.</p>
          <p>I have experience as an AI evaluator, and I currently work as a Python Coding Tutor and English Tutor. Teaching has helped me explain technical ideas clearly and support students as they learn.</p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <SectionLabel number="02">EXPERIENCE</SectionLabel>
      <div className="experience-list">
        {experiences.map((item, index) => (
          <article className="experience-item" key={item.title}>
            <div className="experience-top">
              <div><h3>{item.title}</h3><span>{item.place}</span></div>
              <div className="experience-number">{String(index + 1).padStart(2, "0")}</div>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <SectionLabel number="03">SELECTED PROJECTS</SectionLabel>
      <div className="projects-heading">
        <h2>Things I've <span>built.</span></h2>
        <p>A selection of AI, computer vision, and software projects I've developed throughout my studies.</p>
      </div>
      <div className="projects-showcase">
        <div className="showcase-glow" />
        <img src="/assets/projects-showcase.png" alt="Overview of Juan's projects" />
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-row" key={project.title}>
            <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
            <div className="project-main">
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <a href={project.href} className="project-arrow" target="_blank" rel="noreferrer">View Project <span>↗</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionLabel number="04">TECHNICAL SKILLS</SectionLabel>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-number">{String(index + 1).padStart(2, "0")}</div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <SectionLabel number="05">EDUCATION</SectionLabel>
      <div className="education-list">
        <article className="education-item">
          <div className="education-date">CURRENT</div>
          <div><h3>Raffles Design Institute Jakarta</h3><p>Undergraduate student · Jakarta, Indonesia</p></div>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow" />
      <div className="contact-content">
        <div className="eyebrow">OPEN TO INTERNSHIP OPPORTUNITIES</div>
        <h2>Let's work<br /><span>together.</span></h2>
        <p>I'm open to internship opportunities, collaborations, and conversations about AI and technology.</p>
        <a href="mailto:your.email@example.com" className="btn btn-primary">Get In Touch <span>→</span></a>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="footer-left">© {new Date().getFullYear()} Juan. All rights reserved.</div>
        <div className="footer-links">
          <a href="#" target="_blank" rel="noreferrer">GitHub</a>
          <a href="#" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:your.email@example.com">Email</a>
        </div>
      </footer>
    </>
  );
}
