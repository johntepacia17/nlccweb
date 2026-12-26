import { Reveal } from '@modules/common/components/Reveal';
import { CORE_VALUES } from '@modules/common/constants/identity';
import styles from './CoreValues.module.css';

export function CoreValues() {
  return (
    <ul className={styles.values}>
      {CORE_VALUES.map(({ title, text }, index) => (
        <li key={title}>
          <Reveal delay={index * 0.15} className={styles.fill}>
            <div className={styles.value}>
              <span className={styles.letter} aria-hidden="true">
                {title[0]}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
