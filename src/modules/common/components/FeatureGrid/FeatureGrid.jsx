import { Reveal } from '@modules/common/components/Reveal';
import styles from './FeatureGrid.module.css';

export function FeatureGrid({ items }) {
  return (
    <div className={styles.grid}>
      {items.map(({ title, text }, index) => (
        <Reveal key={title} delay={index * 0.12} className={styles.item}>
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </div>
  );
}
