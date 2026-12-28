import { useRef } from 'react';
import usePointerEffect from '../../hooks/usePointerEffect.js';
import styles from './PointerEffect.module.css';

// Decorative only: the normal cursor stays visible.
export default function PointerEffect() {
  const ringRef = useRef(null);
  const tapRef = useRef(null);
  usePointerEffect(ringRef, tapRef);

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className={styles.ring} />
      <div ref={tapRef} className={styles.tap} />
    </div>
  );
}
