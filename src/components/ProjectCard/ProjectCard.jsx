import { Link } from 'react-router-dom';
import LinkIcon from '../LinkIcon/LinkIcon.jsx';
import TagList from '../TagList/TagList.jsx';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  const [cover] = project.images;
  return (
    <article className={styles.card}>
      <img className={styles.cover} src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy" />
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.type}>{project.type}</p>
        <p>{project.summary}</p>
        <TagList items={project.tech} label={`Technology used in ${project.title}`} />
        <div className={styles.links}>
          <Link className={styles.link} to={`/projects/${project.slug}`}>
            <LinkIcon name="details" />
            <span>
              View details <span className="visuallyHidden">of {project.title}</span>
            </span>
          </Link>
          {project.demoUrl && (
            <a className={styles.link} href={project.demoUrl}>
              <LinkIcon name="external" />
              <span>
                Visit live site <span className="visuallyHidden">of {project.title}</span>
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
