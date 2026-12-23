
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/projects.js";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  const handleMove = (event) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    gsap.to(card, {
      rotateY: (x - 0.5) * 5,
      rotateX: (0.5 - y) * 5,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 900,
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  return (
    <article className="project-card">
      <div
        className="project-visual"
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="project-visual-grid" />

        <span className="project-visual-number">
          PROJECT / {String(index + 1).padStart(2, "0")}
        </span>

        <div className="project-art">
          <span>{project.name}</span>
          <div className="project-art-shape" />
        </div>

        <span className="project-visual-status">
          {project.status}
        </span>
      </div>

      <div className="project-information">
        <div className="project-heading">
          <span className="project-number">
            {String(index + 1).padStart(2, "0")} / {project.category}
          </span>

          <h2>{project.name}</h2>

          <p>{project.description}</p>
        </div>

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>
          ) : (
            <span className="project-link-disabled">
              REPOSITORY TO BE ADDED
            </span>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".project-card", {
        y: 55,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <main className="projects-page" ref={pageRef}>

      <section className="projects-hero">
        <div className="projects-eyebrow">
          <span className="status-dot" />
          SELECTED WORK / 2024 — 2026
        </div>

        <h1>
          THINGS
          <br />
          I'VE <span>BUILT.</span>
        </h1>

        <div className="projects-hero-bottom">
          <p>
            A collection of experiments, applications
            and projects built through curiosity,
            learning and hands-on development.
          </p>

          <span>06 PROJECTS / PORTFOLIO</span>
        </div>
      </section>

      <section className="projects-grid-section">
        <div className="projects-section-heading">
          <span>01 — SELECTED PROJECTS</span>
          <span>BUILD / EXPERIMENT / IMPROVE</span>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="projects-end">
        <span>MORE IDEAS. MORE EXPERIMENTS.</span>

        <h2>
          THE NEXT
          <br />
          <span>ONE IS IN PROGRESS.</span>
        </h2>

        <Link to="/contact">
          HAVE A PROJECT IN MIND? ↗
        </Link>
      </section>

    </main>
  );
}
