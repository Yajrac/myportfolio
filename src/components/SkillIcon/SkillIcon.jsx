import styles from './SkillIcon.module.css';
import { drawings, logos } from './skillIcons.js';

// Decorative: the skill name is always written beside it. Shows nothing if the skill has no icon.
export default function SkillIcon({ name }) {
  const path = logos[name] ?? drawings[name];
  if (!path) return null;
  return (
    <svg className={logos[name] ? styles.logo : styles.drawing} viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
