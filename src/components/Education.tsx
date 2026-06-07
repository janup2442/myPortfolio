import { educationData } from "../portfolio.data";
import styles from "./Education.module.css";
import { useInView } from "react-intersection-observer";
import { GraduationCap } from "lucide-react";
import { useState } from "react";

export function EducationSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="education" className={styles.education} ref={ref}>
      <div className={styles.container}>
        <h2 className={inView ? styles.titleVisible : ""}>
          <GraduationCap size={32} />
          Educational Roadmap
        </h2>

        <div className={styles.timeline}>
          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              className={`${styles.timelineItem} ${inView ? styles.visible : ""}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline Connector */}
              {index < educationData.length - 1 && (
                <div className={styles.connector}></div>
              )}

              {/* Timeline Node */}
              <div className={styles.node}></div>

              {/* Content Card */}
              <div
                className={`${styles.card} ${
                  expandedId === edu.id ? styles.expanded : ""
                }`}
              >
                <div
                  className={styles.cardHeader}
                  onClick={() => toggleExpand(edu.id)}
                >
                  <div>
                    <h3>{edu.degree}</h3>
                    <p className={styles.school}>{edu.school}</p>
                    <p className={styles.field}>{edu.field}</p>
                  </div>
                  <div className={styles.dates}>
                    {edu.startDate} - {edu.endDate}
                  </div>
                </div>

                {expandedId === edu.id && (
                  <div className={styles.cardContent}>
                    {edu.description && (
                      <p className={styles.description}>{edu.description}</p>
                    )}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className={styles.achievements}>
                        <h4>Key Achievements:</h4>
                        <ul>
                          {edu.achievements.map((achievement, idx) => (
                            <li key={idx}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}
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
