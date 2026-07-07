import { NavLink } from 'react-router-dom';
import { AuthPanel } from '../AuthPanel/AuthPanel.jsx';
import { pages, siteContent } from '../../content/siteContent.js';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="/" aria-label="Gå til forsiden">
        <span className={styles.logoMark}>K5G</span>
        <span>
          <strong>{siteContent.domain}</strong>
          <small>{siteContent.tagline}</small>
        </span>
      </a>

      <nav className={styles.nav} aria-label="Hovedmeny">
        {pages.map((page) => (
          <NavLink
            key={page.href}
            to={page.href}
            className={({ isActive }) => (isActive ? styles.active : undefined)}
          >
            {page.label}
          </NavLink>
        ))}
      </nav>

      <AuthPanel compact />
    </header>
  );
}
