import Section from '../../components/Section/Section.jsx';
import TagList from '../../components/TagList/TagList.jsx';
import { skillGroups } from '../../data/skills.js';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className={styles.groups}>
        {skillGroups.map(({ name, skills }) => (
          <div key={name} className={styles.group}>
            <h3 className={styles.name}>{name}</h3>
            <TagList items={skills} label={`${name} skills`} showIcons />
          </div>
        ))}
      </div>
    </Section>
  );
}
