import { Button } from '@modules/common/components/Button';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { CHURCH } from '@modules/common/constants/church';
import styles from './VisitCta.module.css';

export function VisitCta() {
  return (
    <Section tone="dark">
      <Reveal className={styles.cta}>
        <h2>Come and worship with us</h2>
        <p>
          {CHURCH.service.label}, {CHURCH.service.time}. You are welcome just as you are.
        </p>
        <Button to="/contact">Plan your visit</Button>
      </Reveal>
    </Section>
  );
}
