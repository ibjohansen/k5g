import { siteContent } from '../../content/siteContent.js';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p>
        © {year} {siteContent.domain}. Laget for GitHub Pages, React og Vite.
      </p>
      <a href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</a>
    </footer>
  );
}
