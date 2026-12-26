import { Button } from '@modules/common/components/Button';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { SectionHeading } from '@modules/common/components/SectionHeading';
import { CHURCH } from '@modules/common/constants/church';
import { VISION } from '@modules/common/constants/identity';
import { IMAGES } from '@modules/common/constants/images';
import styles from './Welcome.module.css';

export function Welcome() {
  return (
    <Section>
      <div className={styles.grid}>
        <div>
          <SectionHeading
            eyebrow="Welcome"
            title="A Church Family Centered on Christ"
            className={styles.heading}
          />
          <Reveal>
            <p className={styles.lead}>
              {CHURCH.name} was founded by our Lord Jesus Christ through His faithful disciples in
              February {CHURCH.founded}.
            </p>
            <p>
              We are a Baptist church in {CHURCH.city}, and a member church of the{' '}
              {CHURCH.affiliation}.
            </p>
            <p>
              <strong>Our vision:</strong> {VISION}
            </p>
            <Button to="/about" variant="outline">
              Who we are
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.15} className={styles.media}>
          <img src={IMAGES.gathering.src} alt={IMAGES.gathering.alt} loading="lazy" />
        </Reveal>
      </div>
    </Section>
  );
}
