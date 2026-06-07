import { projectsData } from "../portfolio.data";
import styles from "./Projects.module.css";
import { useInView } from "react-intersection-observer";
import { Code2, Github, ExternalLink } from "lucide-react";
import { useState } from "react";

export function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className={styles.projects} ref={ref}>
      <div className={styles.container}>
        <h2 className={inView ? styles.titleVisible : ""}>
          <Code2 size={32} />
          Featured Projects
        </h2>

        <div className={styles.grid}>
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className={`${styles.projectCard} ${
                expandedId === project.id ? styles.expanded : ""
              } ${inView ? styles.visible : ""}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Image Section */}
              {project.image && (
                <div className={styles.imageWrapper}>
                  <img src={project.image} alt={project.title} />
                  <div className={styles.overlay}></div>
                </div>
              )}

              {/* Content */}
              <div className={styles.content}>
                <h3>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                {/* Technologies */}
                <div className={styles.techs}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links Button */}
                <button
                  className={styles.toggleBtn}
                  onClick={() => toggleExpand(project.id)}
                >
                  {expandedId === project.id ? "Hide Details" : "View Details"}
                </button>

                {/* Expanded Content */}
                {expandedId === project.id && (
                  <div className={styles.expandedContent}>
                    {project.highlights && project.highlights.length > 0 && (
                      <div className={styles.highlights}>
                        <h4>Highlights:</h4>
                        <ul>
                          {project.highlights.map((highlight, idx) => (
                            <li key={idx}>{highlight}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(project.startDate || project.endDate) && (
                      <p className={styles.period}>
                        <strong>Duration:</strong> {project.startDate} -{" "}
                        {project.endDate}
                      </p>
                    )}

                    {/* Links */}
                    <div className={styles.links}>
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          <Github size={18} />
                          Repository
                        </a>
                      )}
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          <ExternalLink size={18} />
                          Live Demo
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          <ExternalLink size={18} />
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
