import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { Reveal } from '@modules/common/components/Reveal';
import { VISION } from '@modules/common/constants/identity';
import { ministryColors } from '@modules/common/constants/ministryColors';
// Shares the Mission section's look.
import styles from '../MissionGrid/MissionGrid.module.css';
import own from './VisionGrid.module.css';

export function VisionGrid() {
  return (
    <>
      <Reveal className={`${styles.lead} ${own.lead}`}>
        <span className={styles.badge} style={ministryColors('exalt')}>
          <MinistryIcon id="god" />
        </span>
        <p className={own.statement}>{VISION}</p>
      </Reveal>
    </>
  );
}
