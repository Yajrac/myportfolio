import SkillIcon from '../SkillIcon/SkillIcon.jsx';
import styles from './TagList.module.css';

export default function TagList({ items, label, showIcons = false }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.tag}>
          {showIcons && <SkillIcon name={item} />}
          {item}
        </li>
      ))}
    </ul>
  );
}
