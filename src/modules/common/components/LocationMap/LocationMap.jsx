import { Reveal } from '@modules/common/components/Reveal';
import { CHURCH } from '@modules/common/constants/church';
import styles from './LocationMap.module.css';

export function LocationMap() {
  return (
    <Reveal>
      <iframe
        className={styles.map}
        src={CHURCH.mapEmbedUrl}
        title={`Map to ${CHURCH.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </Reveal>
  );
}
