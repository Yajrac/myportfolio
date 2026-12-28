import styles from './Section.module.css';

export default function Section({ id, title, tinted = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tinted ? styles.tinted : undefined}>
      <div className={styles.inner}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
