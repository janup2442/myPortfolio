import { portfolioConfig } from "../portfolio.data";
import styles from "./Hero.module.css";
import { Github, Linkedin, Youtube, Code, FileText } from "lucide-react";
import { useInView } from "react-intersection-observer";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  Github: <Github size={24} />,
  Linkedin: <Linkedin size={24} />,
  Youtube: <Youtube size={24} />,
  Code: <Code size={24} />,
  Resume: <FileText size={24} />,
};

export function HeroSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className={styles.hero} ref={ref}>
      <div className={`${styles.container} ${inView ? styles.visible : ""}`}>
        {/* Profile Section */}
        <div className={styles.profileSection}>
          <div className={styles.profileImageWrapper}>
            <div className={styles.profileImage}>
              <img
                src="profile_pic2.png"
                alt="Profile"
              />
            </div>
          </div>

          <h1 className={styles.name}>{portfolioConfig.name}</h1>
          <h2 className={styles.designation}>{portfolioConfig.designation}</h2>
          <p className={styles.tagline}>{portfolioConfig.tagline}</p>

          {/* Social Links */}
          <div className={styles.socialLinks}>
            {portfolioConfig.socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title={link.name}
              >
                {iconMap[link.icon] || <Code size={24} />}
              </a>
            ))}
          </div>
        </div>

        {/* About Section */}
        <div className={styles.aboutSection}>
          <h3>About Me</h3>
          <p>{portfolioConfig.bio}</p>

          <div className={styles.infoGrid}>
            {portfolioConfig.email && (
              <div className={styles.infoItem}>
                <span className={styles.label}>Email:</span>
                <a href={`mailto:${portfolioConfig.email}`}>
                  {portfolioConfig.email}
                </a>
              </div>
            )}
            {portfolioConfig.phone && (
              <div className={styles.infoItem}>
                <span className={styles.label}>Phone:</span>
                <a href={`tel:${portfolioConfig.phone}`}>
                  {portfolioConfig.phone}
                </a>
              </div>
            )}
            {portfolioConfig.location && (
              <div className={styles.infoItem}>
                <span className={styles.label}>Location:</span>
                <span>{portfolioConfig.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot}></div>
      </div>
    </section>
  );
}
