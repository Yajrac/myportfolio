import { useRef } from 'react';
import usePointerEffect from '../../hooks/usePointerEffect.js';
import styles from './PointerEffect.module.css';

// Decorative only: the normal cursor stays visible.
export default function PointerEffect() {
  const ringRef = useRef(null);
  usePointerEffect(ringRef);
  return <div ref={ringRef} className={styles.ring} aria-hidden="true" />;
}
