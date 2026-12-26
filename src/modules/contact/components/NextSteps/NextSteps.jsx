import { Link } from 'react-router';
import { Button } from '@modules/common/components/Button';
import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { CHURCH } from '@modules/common/constants/church';
import { ministryColors } from '@modules/common/constants/ministryColors';
import { CLASSES } from '@modules/common/constants/strategy';
import styles from './NextSteps.module.css';

export function NextSteps() {
  return (
    <Section eyebrow="Grow with us" title="Your next steps" tone="tint">
      <ol className={styles.steps}>
        {CLASSES.map(({ id, number, name }, index) => (
          <li key={id} style={ministryColors(id)}>
            <Reveal delay={index * 0.12}>
              <div className={styles.step}>
                <span className={styles.badge}>
                  <MinistryIcon id={id} />
                </span>
                <p>Class {number}</p>
                <h3>{name}</h3>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className={styles.actions}>
        <Button href={CHURCH.facebookUrl}>Ask about Class 101</Button>
        <Link to="/about">See what each class covers</Link>
      </Reveal>
    </Section>
  );
}
