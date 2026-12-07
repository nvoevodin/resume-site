import { useEffect, useState } from "react";
import Particles from "./components/Particles.jsx";
import { profile, stats, experience, education, skills, projects } from "./data.js";

const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["home", ...sections.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Nav({ active }) {
  return (
    <nav className="nav">
      <a href="#home" className="nav-brand">NV</a>
      <ul>
        {sections.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <header id="home" className="hero">
      <Particles />
      <div className="hero-inner">
        <p className="eyebrow">{profile.headline}</p>
        <h1>
          I'm <span className="accent">Nikita</span> Voevodin
        </h1>
        <p className="tagline">{profile.tagline}</p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>Get in touch</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href={profile.book} target="_blank" rel="noreferrer">My Book</a>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to about">↓</a>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About</h2>
      <div className="about-grid">
        <img className="avatar" src={profile.image} alt="Nikita Voevodin" />
        <div>
          {profile.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="muted">{profile.location}</p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article className="job" key={`${job.company}-${job.period}`}>
            <div className="job-head">
              <div>
                <h3>{job.title}</h3>
                <div className="company">{job.company}</div>
              </div>
              <div className="period">{job.period}</div>
            </div>
            <ul>
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skill-groups">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <a className="card" key={p.title} href={p.url} target="_blank" rel="noreferrer">
            <h3>{p.title}</h3>
            <div className="card-tag">{p.tag}</div>
            <p>{p.description}</p>
            <span className="card-link">View →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="edu-list">
        {education.map((e) => (
          <div className="edu" key={e.degree}>
            <div>
              <h3>{e.degree}</h3>
              <div className="company">{e.school}</div>
            </div>
            <div className="period">{e.period}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const active = useActiveSection();
  return (
    <>
      <Nav active={active} />
      <Hero />
      <main>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
      </main>
      <footer className="footer">
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <p>© {new Date().getFullYear()} Nikita Voevodin</p>
      </footer>
    </>
  );
}
