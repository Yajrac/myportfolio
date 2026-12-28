import IconBadge from '../../components/IconBadge/IconBadge.jsx';
import Section from '../../components/Section/Section.jsx';
import { certifications, education } from '../../data/profile.js';
import styles from './Education.module.css';

export default function Education() {
  return (
    <Section id="education" title="Education" tinted>
      <ul className={styles.list}>
        {education.map(({ icon, level, school, program, period }) => (
          <li key={level} className={styles.item}>
            <IconBadge name={icon} />
            <div>
              <h3 className={styles.school}>{school}</h3>
              <p>{level}</p>
              {program && <p>{program}</p>}
              {period && <p className={styles.period}>{period}</p>}
            </div>
          </li>
        ))}
      </ul>
      {certifications.length > 0 && (
        <>
          <h3 className={styles.subheading}>Certifications</h3>
          <ul className={styles.list}>
            {certifications.map(({ icon, title, issuer, period }) => (
              <li key={title} className={styles.item}>
                <IconBadge name={icon} />
                <div>
                  <h4 className={styles.certificate}>{title}</h4>
                  <p>{issuer}</p>
                  {period && <p className={styles.period}>{period}</p>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
