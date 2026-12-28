import IconBadge from '../../components/IconBadge/IconBadge.jsx';
import Section from '../../components/Section/Section.jsx';
import { experience } from '../../data/profile.js';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className={styles.list}>
        {experience.map(({ icon, role, organization, parent, period, tasks }) => (
          <li key={role} className={styles.item}>
            <IconBadge name={icon} />
            <div>
              <h3 className={styles.role}>{role}</h3>
              <p>{organization}</p>
              {parent && <p>{parent}</p>}
              {period && <p className={styles.period}>{period}</p>}
              {tasks.length > 0 && (
                <ul className={styles.tasks}>
                  {tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
