import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { Reveal } from '@modules/common/components/Reveal';
import { MISSION } from '@modules/common/constants/identity';
import { ministryColors } from '@modules/common/constants/ministryColors';
import styles from './MissionGrid.module.css';

export function MissionGrid() {
  const { lead, parts } = MISSION;

  return (
    <>
      <Reveal className={styles.lead}>
        <span className={styles.badge} style={ministryColors(lead.id)}>
          <MinistryIcon id={lead.id} />
        </span>
        <p>
          <strong>{lead.title.toUpperCase()}</strong> {lead.text}
        </p>
      </Reveal>
      <ul className={styles.grid}>
        {parts.map(({ id, title, text }, index) => (
          <li key={id} style={ministryColors(id)}>
            <Reveal delay={index * 0.12} className={styles.fill}>
              <div className={styles.card}>
                <span className={styles.badge}>
                  <MinistryIcon id={id} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
