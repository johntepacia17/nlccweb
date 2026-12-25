import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { CHURCH } from '@modules/common/constants/church';
import { IMAGES } from '@modules/common/constants/images';
import { NAV_LINKS } from '@modules/common/constants/navigation';
import styles from './Header.module.css';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link className={styles.brand} to="/" onClick={close}>
          {/* Decorative: the church name beside it labels the link. */}
          <img className={styles.logo} src={IMAGES.logo.src} alt="" />
          <span>{CHURCH.name}</span>
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main"
          className={`${styles.nav} ${isOpen ? styles.open : ''}`}
        >
          <NavList onNavigate={close} />
        </nav>
      </div>
    </header>
  );
}

function NavList({ onNavigate }) {
  return (
    <ul className={styles.list}>
      {NAV_LINKS.map(({ to, label }) => (
        <li key={to}>
          <NavLink className={styles.link} to={to} onClick={onNavigate}>
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
