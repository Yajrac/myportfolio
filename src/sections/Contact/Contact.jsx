import ContactForm from '../../components/ContactForm/ContactForm.jsx';
import CopyButton from '../../components/CopyButton/CopyButton.jsx';
import IconBadge from '../../components/IconBadge/IconBadge.jsx';
import Section from '../../components/Section/Section.jsx';
import { contacts, formEndpoint } from '../../data/profile.js';
import styles from './Contact.module.css';

const email = contacts.find(({ icon }) => icon === 'email');

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className={styles.layout}>
        <ul className={styles.list}>
          {contacts.map(({ icon, label, text, href, copyLabel }) => (
            <li key={label} className={styles.item}>
              <IconBadge name={icon} />
              <div>
                <h3 className={styles.label}>{label}</h3>
                <div className={styles.value}>
                  {href ? (
                    <a className={styles.link} href={href}>
                      {text}
                    </a>
                  ) : (
                    <p>{text}</p>
                  )}
                  {copyLabel && <CopyButton value={text} label={copyLabel} />}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {email && <ContactForm to={email.text} endpoint={formEndpoint} />}
      </div>
    </Section>
  );
}
