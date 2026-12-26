import { SectionHeading } from '@modules/common/components/SectionHeading';
import styles from './Section.module.css';

export function Section({ id, eyebrow, title, tone = 'light', children }) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <div className="container">
        {title ? (
          <SectionHeading eyebrow={eyebrow} title={title} className={styles.heading} />
        ) : null}
        {children}
      </div>
    </section>
  );
}
