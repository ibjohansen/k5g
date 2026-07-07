import { useAuth } from '../../services/auth/useAuth.js';
import styles from './AuthPanel.module.css';

export function AuthPanel({ compact = false }) {
  const { user, status, error, isAuthConfigured, signInWithGoogle, signInWithFacebook, signOut } =
    useAuth();

  if (status === 'loading') {
    return <div className={styles.panel}>Sjekker innlogging...</div>;
  }

  if (user) {
    return (
      <div className={compact ? styles.compactPanel : styles.panel}>
        <div className={styles.userInfo}>
          {user.photoURL ? <img src={user.photoURL} alt="" className={styles.avatar} /> : null}
          <span>
            <strong>{user.displayName || user.email || 'Innlogget'}</strong>
            {!compact ? <small>Du ser nå også innlogget innhold.</small> : null}
          </span>
        </div>
        <button className="button button-secondary" type="button" onClick={signOut}>
          Logg ut
        </button>
      </div>
    );
  }

  return (
    <div className={compact ? styles.compactPanel : styles.panel}>
      {!compact ? (
        <div>
          <strong>Logg inn</strong>
          <p>Bruk Google eller Facebook for å se private seksjoner når Firebase er satt opp.</p>
        </div>
      ) : null}

      <div className={styles.actions}>
        <button
          className="button button-primary"
          type="button"
          onClick={signInWithGoogle}
          disabled={!isAuthConfigured}
        >
          Google
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={signInWithFacebook}
          disabled={!isAuthConfigured}
        >
          Facebook
        </button>
      </div>

      {!isAuthConfigured ? (
        <p className={styles.hint}>Firebase er ikke konfigurert ennå. Se README.md og .env.example.</p>
      ) : null}

      {error ? <p className={styles.error}>{error}</p> : null}
    </div>
  );
}
