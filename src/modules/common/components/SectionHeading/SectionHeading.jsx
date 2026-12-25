import { Reveal } from '@modules/common/components/Reveal';
import styles from './SectionHeading.module.css';

export function SectionHeading({ eyebrow, title, className }) {
  return (
    <Reveal className={className}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2>{title}</h2>
    </Reveal>
  );
}
