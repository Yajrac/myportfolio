import styles from './MenuIcon.module.css';

// Decorative: the button that uses this icon must have an aria-label.
export default function MenuIcon({ isOpen }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d={isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
    </svg>
  );
}
