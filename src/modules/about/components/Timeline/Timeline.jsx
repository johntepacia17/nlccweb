import { Reveal } from '@modules/common/components/Reveal';
import styles from './Timeline.module.css';

export function Timeline({ events }) {
  return (
    <ol className={styles.timeline}>
      {events.map(({ year, title, text }) => (
        <li key={year}>
          <Reveal className={styles.event}>
            <p className={styles.year}>{year}</p>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
