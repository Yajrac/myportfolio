import { profile } from '../../data/profile.js';
import About from '../../sections/About/About.jsx';
import Contact from '../../sections/Contact/Contact.jsx';
import Education from '../../sections/Education/Education.jsx';
import Experience from '../../sections/Experience/Experience.jsx';
import Hero from '../../sections/Hero/Hero.jsx';
import Projects from '../../sections/Projects/Projects.jsx';
import Skills from '../../sections/Skills/Skills.jsx';

export default function Home() {
  return (
    <>
      <title>{`${profile.name} | ${profile.role}`}</title>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
