import { Reveal } from '@modules/common/components/Reveal';
import { SLOGAN } from '@modules/common/constants/identity';
import styles from './SloganBand.module.css';

export function SloganBand() {
  return (
    <div className={styles.band}>
      <Reveal>
        <p className={`container ${styles.slogan}`}>{SLOGAN}</p>
      </Reveal>
    </div>
  );
}
