import styles from "./Footer.module.css";
import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p>
            Built with <Heart size={16} /> using React, TypeScript & Tailwind
            CSS
          </p>
          <p className={styles.copyright}>
            © {currentYear} Anup Jaiswal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
