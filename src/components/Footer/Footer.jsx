import { profile } from '../../data/profile.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.inner}>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
