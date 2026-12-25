import { Link } from 'react-router';
import styles from './Button.module.css';

// Renders an internal link with `to`, or an external one with `href`.
export function Button({ to, href, variant = 'solid', children }) {
  const className = `${styles.button} ${styles[variant]}`;

  return to ? (
    <Link className={className} to={to}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
