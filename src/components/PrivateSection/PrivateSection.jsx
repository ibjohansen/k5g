import { useAuth } from '../../services/auth/useAuth.js';
import styles from './PrivateSection.module.css';

export function PrivateSection({ title = 'Innlogget innhold', children }) {
  const { user, isAuthConfigured } = useAuth();

  if (!isAuthConfigured) {
    return (
      <aside className={styles.locked}>
        <span aria-hidden="true">🔧</span>
        <div>
          <h3>Klart for privat innhold</h3>
          <p>Sett opp Firebase for å aktivere innlogging og vise denne seksjonen kun for innloggede.</p>
        </div>
      </aside>
    );
  }

  if (!user) {
    return (
      <aside className={styles.locked}>
        <span aria-hidden="true">🔒</span>
        <div>
          <h3>{title}</h3>
          <p>Logg inn med Google eller Facebook for å se denne delen.</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className={styles.privateContent}>
      <span aria-hidden="true">✨</span>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </aside>
  );
}
