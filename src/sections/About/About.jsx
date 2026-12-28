import Section from '../../components/Section/Section.jsx';
import { profile } from '../../data/profile.js';
import styles from './About.module.css';

export default function About() {
  return (
    <Section id="about" title="About" tinted>
      <div className={styles.text}>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
