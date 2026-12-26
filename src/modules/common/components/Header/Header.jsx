import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { CHURCH } from '@modules/common/constants/church';
import { IMAGES } from '@modules/common/constants/images';
import { NAV_LINKS } from '@modules/common/constants/navigation';
import styles from './Header.module.css';

// Matches the breakpoint in Header.module.css where the menu becomes a row.
const DESKTOP_QUERY = '(min-width: 56rem)';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current.focus();
    };
    // The toggle is hidden on wide screens, so the menu must not stay open there.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event) => {
      if (event.matches) setIsOpen(false);
    };
    const closeOnHistory = () => setIsOpen(false);

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('popstate', closeOnHistory);
    desktop.addEventListener('change', closeOnDesktop);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('popstate', closeOnHistory);
      desktop.removeEventListener('change', closeOnDesktop);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Tabbing past the last link would move focus behind the open menu.
  const closeOnFocusLeave = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      close();
    }
  };

  return (
    <header className={styles.header} onBlur={closeOnFocusLeave}>
      <div className={`container ${styles.bar}`}>
        <Link className={styles.brand} to="/" onClick={close}>
          {/* Decorative: the church name beside it labels the link. */}
          <img className={styles.logo} src={IMAGES.logo.src} alt="" />
          <span>{CHURCH.name}</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={styles.burger} aria-hidden="true" />
        </button>
        <div
          className={`${styles.backdrop} ${isOpen ? styles.open : ''}`}
          data-testid="menu-backdrop"
          aria-hidden="true"
          onClick={close}
        />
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
