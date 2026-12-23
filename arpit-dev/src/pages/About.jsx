
import { Link } from "react-router-dom";
import "./About.css";
import { journey } from "../data/journey.js";
import { portfolio } from "../data/portfolio.js";

const expertise = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Creating responsive, interactive and visually engaging web experiences.",
    technologies: "HTML · CSS · JavaScript · React · Tailwind CSS",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Building application logic, APIs and backend systems.",
    technologies: "Python · Django · FastAPI",
  },
  {
    number: "03",
    title: "Database & Tools",
    description:
      "Working with databases, version control and development environments.",
    technologies: "SQL · SQLite · Git · GitHub · Linux",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-label">
          <span className="status-dot" />
          GET TO KNOW ME / 001
        </div>

        <h1>
          BEHIND
          <br />
          THE <span>CODE.</span>
        </h1>

        <div className="about-hero-bottom">
          <p>
            I'm {portfolio.name} — a developer,
            problem solver and someone who enjoys
            turning ideas into digital experiences in {portfolio.location}.
          </p>

          <span className="about-index">
            ABOUT / 2026
          </span>
        </div>

        <div className="about-hero-art">
          <div className="about-orbit orbit-one" />
          <div className="about-orbit orbit-two" />
          <div className="about-core" />
          <span className="art-coordinate">
            23° / 00° / 01
          </span>
          <span className="art-caption">
            ALWAYS IN DEVELOPMENT
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="section-meta">
          <span>01 — INTRODUCTION</span>
          <span>WHO I AM</span>
        </div>

        <div className="about-intro-content">
          <h2>
            Not just writing code.
            <br />
            <span>Building ideas.</span>
          </h2>

          <div className="about-description">
            <p>
              Hey, I'm {portfolio.name}. I'm a developer from {portfolio.location}
              with an interest in building meaningful
              digital products and exploring how
              technology works behind the scenes.
            </p>

            <p>
              My journey started with frontend
              development. Over time, I became curious
              about what happens beyond the interface —
              how APIs, servers and databases bring
              applications to life.
            </p>

            <p>
              Today, I'm expanding my knowledge across
              frontend and backend development while
              building projects that help me learn
              through practical experience.
            </p>
            <p>
              I'm currently pursuing a {portfolio.education}, in my{" "}
              {portfolio.year.toLowerCase()}. I also have{" "}
              {portfolio.experience.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="about-approach">
        <div className="section-meta">
          <span>02 — MY APPROACH</span>
          <span>HOW I THINK</span>
        </div>

        <h2>
          LEARN.
          <br />
          BUILD.
          <br />
          <span>IMPROVE.</span>
        </h2>

        <p>
          I believe the best way to understand
          technology is to build something with it.
          Experiment, make mistakes, solve problems
          and keep improving.
        </p>
      </section>

      {/* EXPERTISE */}
      <section className="about-expertise">
        <div className="section-meta">
          <span>03 — EXPERTISE</span>
          <span>MY TOOLKIT</span>
        </div>

        <h2>
          WHAT I <span>WORK WITH.</span>
        </h2>

        <div className="expertise-list">
          {expertise.map((item) => (
            <article
              className="expertise-item"
              key={item.number}
            >
              <span className="expertise-number">
                {item.number}
              </span>

              <div className="expertise-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="expertise-tech">
                  {item.technologies}
                </span>
              </div>

              <span className="expertise-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="about-journey">
        <div className="section-meta">
          <span>04 — THE JOURNEY</span>
          <span>STILL EVOLVING</span>
        </div>

        <h2>
          EVERY STEP
          <br />
          <span>COUNTS.</span>
        </h2>

        <div className="journey-list">
          {journey.map((item) => (
            <article
              className="journey-item"
              key={item.id}
            >
              <span className="journey-number">
                {item.period}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CURRENTLY EXPLORING */}
      <section className="about-exploring">
        <div className="section-meta">
          <span>05 — CURRENTLY EXPLORING</span>
          <span>WHAT'S NEXT?</span>
        </div>

        <h2>
          ALWAYS
          <br />
          <span>CURIOUS.</span>
        </h2>

        <p>
          My learning doesn't stop at what I already know.
          I'm currently strengthening my backend development
          knowledge and exploring new ways to build
          better applications.
        </p>

        <div className="exploring-tags">
          <span>DJANGO</span>
          <span>FASTAPI</span>
          <span>SQL</span>
          <span>REST APIs</span>
          <span>FULL-STACK DEVELOPMENT</span>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="about-contact">
        <span className="about-contact-label">
          06 — WHAT'S NEXT?
        </span>

        <h2>
          HAVE AN IDEA?
          <br />
          <span>LET'S BUILD IT.</span>
        </h2>

        <Link to="/contact" className="about-contact-btn">
          LET'S CONNECT <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default About;
