import { PageHero } from '@modules/common/components/PageHero';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { VisitCta } from '@modules/common/components/VisitCta';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { Timeline } from './components/Timeline';
import { TIMELINE } from './data/timeline';

export default function AboutPage() {
  useDocumentTitle('About');

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Our story"
        intro="A church family in Mandaue City since 1996."
        image={IMAGES.pews}
      />
      <Section eyebrow="Our journey" title="How we began">
        <Timeline events={TIMELINE} />
      </Section>
      <Section eyebrow="Who we are" title="What it means to be Baptist" tone="tint">
        <Reveal>
          <p>
            Baptists are Christians who hold the Bible as their authority, baptize those who have
            personally trusted in Christ, and believe each local church is responsible to Him as its
            Head.
          </p>
          <p>
            Local churches also work together. Through our association, we share fellowship and
            ministry with other Baptist churches.
          </p>
        </Reveal>
      </Section>
      <VisitCta />
    </>
  );
}
