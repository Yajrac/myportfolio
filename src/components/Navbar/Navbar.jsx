import { useState } from 'react';
import { Link } from 'react-router-dom';
import { navigation } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import MenuIcon from '../MenuIcon/MenuIcon.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} to="/" onClick={closeMenu}>
          {profile.name}
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={isOpen ? 'Close' : 'Menu'}
            aria-expanded={isOpen}
            aria-controls="main-menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            <MenuIcon isOpen={isOpen} />
          </button>
          <ul id="main-menu" className={`${styles.links} ${isOpen ? styles.open : ''}`}>
            {navigation.map(({ label, to }) => (
              <li key={to}>
                <Link className={styles.link} to={to} onClick={closeMenu}>
                  {label}
                </Link>
              </li>
            ))}
            <li className={styles.theme}>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
