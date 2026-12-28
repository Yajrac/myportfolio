import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx';
import Section from '../../components/Section/Section.jsx';
import { projects } from '../../data/projects.js';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <Section id="projects" title="Projects" tinted>
      <div className={styles.list}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
