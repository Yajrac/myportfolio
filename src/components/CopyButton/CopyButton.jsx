import { useEffect, useState } from 'react';
import styles from './CopyButton.module.css';

const copyIcon = 'M9 9h11v11H9zM5 15H4V4h11v1';
const checkIcon = 'M5 13l4 4L19 7';

export default function CopyButton({ value, label }) {
  const [result, setResult] = useState(null); // null, 'copied' or 'failed'

  useEffect(() => {
    if (result !== 'copied') return undefined;
    const timer = setTimeout(() => setResult(null), 2500);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <>
      <button type="button" className={styles.button} aria-label={label} title={label} onClick={copy}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <path d={result === 'copied' ? checkIcon : copyIcon} />
        </svg>
      </button>
      <span role="status" className={result === 'failed' ? styles.error : 'visuallyHidden'}>
        {result === 'copied' && 'Copied'}
        {result === 'failed' && 'Could not copy'}
      </span>
    </>
  );
}
