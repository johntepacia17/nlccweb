import { Reveal } from '@modules/common/components/Reveal';
import styles from './StatementList.module.css';

export function StatementList({ statements }) {
  return (
    <ol className={styles.list}>
      {statements.map((statement) => (
        <li key={statement} className={styles.item}>
          <Reveal>
            <p className={styles.text}>{statement}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
