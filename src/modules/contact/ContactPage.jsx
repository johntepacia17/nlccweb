import { Button } from '@modules/common/components/Button';
import { LocationMap } from '@modules/common/components/LocationMap';
import { PageHero } from '@modules/common/components/PageHero';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { VisitDetails } from '@modules/common/components/VisitDetails';
import { CHURCH } from '@modules/common/constants/church';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { NextSteps } from './components/NextSteps';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  useDocumentTitle('Contact');

  return (
    <>
      <PageHero
        eyebrow="Visit us"
        title="Plan Your Visit"
        intro="New here? Come and say hello. We would love to meet you this Sunday."
        image={IMAGES.hills}
      />
      <Section eyebrow="Join us" title="When and Where">
        <Reveal>
          <VisitDetails />
          <div className={styles.actions}>
            <Button href={CHURCH.mapUrl}>Open in Google Maps</Button>
            <Button href={CHURCH.facebookUrl} variant="outline">
              Message us on Facebook
            </Button>
          </div>
        </Reveal>
      </Section>
      <NextSteps />
      <LocationMap />
    </>
  );
}
