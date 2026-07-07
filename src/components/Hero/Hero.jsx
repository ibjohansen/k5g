import styles from './Hero.module.css';

export function Hero({ eyebrow, title, intro, imageSrc, imageAlt, children }) {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        <p>{intro}</p>
        {children ? <div className={styles.actions}>{children}</div> : null}
      </div>
      <div className={styles.imageWrap}>
        <img src={imageSrc} alt={imageAlt} />
      </div>
    </section>
  );
}
