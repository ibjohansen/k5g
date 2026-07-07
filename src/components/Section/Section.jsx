import styles from './Section.module.css';

export function Section({ eyebrow, title, intro, children, variant = 'default' }) {
  return (
    <section className={`${styles.section} ${styles[variant] ?? ''}`}>
      <div className={styles.heading}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2>{title}</h2> : null}
        {intro ? <p>{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
