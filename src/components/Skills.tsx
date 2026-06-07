import { skillsData } from "../portfolio.data";
import styles from "./Skills.module.css";
import { useInView } from "react-intersection-observer";
import { Zap } from "lucide-react";
import * as LucideIcons from "lucide-react";

export function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const getIcon = (iconName?: string) => {
    if (!iconName) return <Zap size={24} />;
    const Icon = LucideIcons[iconName as keyof typeof LucideIcons];
    return Icon ? <Icon size={24} /> : <Zap size={24} />;
  };

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.container}>
        <h2 className={inView ? styles.titleVisible : ""}>
          <Zap size={32} />
          Skills & Expertise
        </h2>

        <div className={styles.categoriesGrid}>
          {skillsData.map((category, idx) => (
            <div
              key={category.id}
              className={`${styles.categoryCard} ${inView ? styles.visible : ""}`}
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <h3>{category.category}</h3>

              <div className={styles.skillsGrid}>
                {category.skills.map((skill) => (
                  <div key={skill.id} className={styles.skillItem}>
                    <div className={styles.skillIcon}>
                      {getIcon(skill.icon)}
                    </div>
                    <div className={styles.skillName}>{skill.name}</div>
                    {skill.level && (
                      <div className={styles.levelIndicator}>
                        <div className={styles.levelBars}>
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className={`${styles.bar} ${
                                i <
                                (skill.level === "expert"
                                  ? 4
                                  : skill.level === "advanced"
                                  ? 3
                                  : skill.level === "intermediate"
                                  ? 2
                                  : 1)
                                  ? styles.filled
                                  : ""
                              }`}
                            ></div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
