import Button from '../../components/Button/Button.jsx';
import LinkIcon from '../../components/LinkIcon/LinkIcon.jsx';
import { profile } from '../../data/profile.js';
import styles from './Hero.module.css';

export default function Hero() {
  const { photo } = profile;
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title" className={styles.title} tabIndex={-1}>
          <span className={styles.name}>{profile.name}</span> <span className={styles.role}>{profile.role}</span>
        </h1>
        <p className={styles.summary}>{profile.summary}</p>
        <div className={styles.actions}>
          <Button to="/#projects">
            <LinkIcon name="projects" />
            View projects
          </Button>
          {profile.resume && (
            <Button href={profile.resume} variant="secondary">
              <LinkIcon name="resume" />
              View resume (PDF)
            </Button>
          )}
          <Button to="/#contact" variant="secondary">
            <LinkIcon name="contact" />
            Contact me
          </Button>
        </div>
      </div>
      {photo && (
        <div className={styles.frame}>
          <img className={styles.photo} src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} fetchPriority="high" />
        </div>
      )}
    </section>
  );
}
