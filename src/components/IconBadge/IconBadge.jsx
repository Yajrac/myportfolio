import styles from './IconBadge.module.css';

const paths = {
  college: 'M12 4 2 9l10 5 10-5-10-5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6',
  highSchool: 'M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M9 12h.01M12 12h.01M15 12h.01',
  elementary: 'M12 7c-2-1.5-5-2-9-2v13c4 0 7 .5 9 2 2-1.5 5-2 9-2V5c-4 0-7 .5-9 2zM12 7v13',
  office: 'M3 8h18v12H3zM9 8V5h6v3M3 13h18M12 12v2',
  certificate: 'M6 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0M8.500 14 7 22l5-3 5 3-1.500-8M9.500 9l2 2 3-3.500',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
  phone:
    'M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
  location: 'M12 21c-4-4.500-7-7.500-7-11a7 7 0 0 1 14 0c0 3.500-3 6.500-7 11zM9.500 10a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0',
  link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
};

// Decorative: always write the meaning in text beside it.
export default function IconBadge({ name }) {
  return (
    <span className={styles.badge} aria-hidden="true">
      <svg className={styles.icon} viewBox="0 0 24 24">
        <path d={paths[name]} />
      </svg>
    </span>
  );
}
