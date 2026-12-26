import { Button } from '@modules/common/components/Button';
import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { MISSION } from '@modules/common/constants/identity';
import { ministryColors } from '@modules/common/constants/ministryColors';
import styles from './MissionStrip.module.css';

export function MissionStrip() {
  return (
    <Section eyebrow="Our mission" title="Exalt God Through…" tone="dark">
      <ul className={styles.strip}>
        {MISSION.parts.map(({ id, title, text }, index) => (
          <li key={id} style={ministryColors(id)}>
            <Reveal delay={index * 0.12}>
              <span className={styles.badge}>
                <MinistryIcon id={id} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal>
        <Button to="/about">See how we make disciples</Button>
      </Reveal>
    </Section>
  );
}
