import { experienceData } from "../portfolio.data";
import styles from "./Experience.module.css";
import { useInView } from "react-intersection-observer";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className={styles.experience} ref={ref}>
      <div className={styles.container}>
        <h2 className={inView ? styles.titleVisible : ""}>
          <Briefcase size={32} />
          Professional Experience
        </h2>

        <div className={styles.timeline}>
          {experienceData.map((exp, index) => (
            <div
              key={exp.id}
              className={`${styles.timelineItem} ${inView ? styles.visible : ""}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={styles.marker}></div>
              <div className={styles.card}>
                <div className={styles.header}>
                  <div>
                    <h3>{exp.position}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <div className={styles.badge}>
                    {exp.isCurrently ? (
                      <span className={styles.current}>Current</span>
                    ) : null}
                  </div>
                </div>

                <p className={styles.dates}>
                  {exp.startDate} - {exp.endDate || "Present"}
                </p>

                <p className={styles.description}>{exp.description}</p>

                <div className={styles.techs}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className={styles.achievements}>
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
