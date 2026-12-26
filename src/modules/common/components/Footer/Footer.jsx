import { Link } from 'react-router';
import { CHURCH } from '@modules/common/constants/church';
import { VISION } from '@modules/common/constants/identity';
import { IMAGES } from '@modules/common/constants/images';
import { NAV_LINKS } from '@modules/common/constants/navigation';
import styles from './Footer.module.css';

const CONNECT_LINKS = [
  { href: CHURCH.facebookUrl, label: 'Follow on Facebook' },
  { href: CHURCH.mapUrl, label: 'Get directions' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <img className={styles.logo} src={IMAGES.logo.src} alt={IMAGES.logo.alt} loading="lazy" />
          <p className={styles.brand}>{CHURCH.name}</p>
          <p>A Baptist church in {CHURCH.city}.</p>
          <p className={styles.vision}>{VISION}</p>
        </div>
        <div>
          <p>
            {CHURCH.service.label}
            <br />
            {CHURCH.service.time}
          </p>
          <address>{CHURCH.address}</address>
        </div>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={styles.title}>Connect With Us</h2>
          <p>Have a question or planning to visit? We would love to hear from you.</p>
          <ul className={styles.links}>
            {CONNECT_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={`container ${styles.legal}`}>
        © {new Date().getFullYear()} {CHURCH.name}, Inc.
      </p>
    </footer>
  );
}
