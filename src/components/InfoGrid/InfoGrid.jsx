import styles from './InfoGrid.module.css';

export function InfoGrid({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <article className={styles.card} key={item.title}>
          <span className={styles.icon} aria-hidden="true">
            {item.icon}
          </span>
          <h3>{item.title}</h3>
          {item.href ? <a href={item.href}>{item.text}</a> : <p>{item.text}</p>}
        </article>
      ))}
    </div>
  );
}
