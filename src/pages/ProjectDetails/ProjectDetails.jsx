import { Link, useParams } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import LinkIcon from '../../components/LinkIcon/LinkIcon.jsx';
import TagList from '../../components/TagList/TagList.jsx';
import { profile } from '../../data/profile.js';
import { projects } from '../../data/projects.js';
import NotFound from '../NotFound/NotFound.jsx';
import styles from './ProjectDetails.module.css';

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFound />;

  return (
    <article className={styles.page}>
      <title>{`${project.title} | ${profile.name}`}</title>
      <Link to="/#projects">Back to projects</Link>

      <header className={styles.header}>
        <h1 className={styles.title} tabIndex={-1}>
          {project.title}
        </h1>
        <p className={styles.type}>{project.type}</p>
        {project.note && <p className={styles.note}>{project.note}</p>}
        {(project.demoUrl || project.codeUrl) && (
          <div className={styles.actions}>
            {project.demoUrl && (
              <Button href={project.demoUrl}>
                <LinkIcon name="external" />
                Visit live site
              </Button>
            )}
            {project.codeUrl && (
              <Button href={project.codeUrl} variant="secondary">
                View source code
              </Button>
            )}
          </div>
        )}
        {project.demoNote && <p className={styles.type}>{project.demoNote}</p>}
      </header>

      <div className={styles.text}>
        <section>
          <h2 className={styles.heading}>Problem</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2 className={styles.heading}>Solution</h2>
          <p>{project.solution}</p>
        </section>
        {project.role && (
          <section>
            <h2 className={styles.heading}>My role</h2>
            <p>{project.role}</p>
          </section>
        )}
        <section>
          <h2 className={styles.heading}>Main features</h2>
          <ul className={styles.features}>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className={styles.heading}>Technology</h2>
          <TagList items={project.tech} label="Technology used" />
        </section>
      </div>

      <section>
        <h2 className={styles.heading}>Screenshots</h2>
        <div className={styles.gallery}>
          {project.images.map((image) => (
            <figure key={image.src}>
              <img className={styles.image} src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
              <figcaption className={styles.caption}>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
