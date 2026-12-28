import styles from './LinkIcon.module.css';

const paths = {
  details: 'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  projects: 'M3 6h6l2 2h10v11H3z',
  contact: 'M3 5h18v14H3zM3 6l9 7 9-7',
  resume: 'M12 4v11M7 11l5 5 5-5M4 20h16',
};

// Decorative: always place it beside link text.
export default function LinkIcon({ name }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
