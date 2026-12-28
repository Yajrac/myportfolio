import { Link } from 'react-router-dom';
import styles from './Button.module.css';

// Use `to` for pages in this site and `href` for files or other sites.
export default function Button({ to, href, variant = 'primary', children }) {
  const className = `${styles.button} ${styles[variant]}`;
  return to ? (
    <Link className={className} to={to}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
