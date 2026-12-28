import Button from '../../components/Button/Button.jsx';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <title>Page not found</title>
      <h1 className={styles.title} tabIndex={-1}>
        Page not found
      </h1>
      <p>This address does not match any page. It may have been moved or mistyped.</p>
      <Button to="/">Go to the home page</Button>
    </div>
  );
}
