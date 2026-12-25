import { CHURCH } from '@modules/common/constants/church';
import styles from './VisitDetails.module.css';

const DETAILS = [
  { term: CHURCH.service.label, description: CHURCH.service.time },
  { term: 'Where we meet', description: CHURCH.address },
];

export function VisitDetails() {
  return (
    <dl className={styles.details}>
      {DETAILS.map(({ term, description }) => (
        <div key={term} className={styles.item}>
          <dt>{term}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}
