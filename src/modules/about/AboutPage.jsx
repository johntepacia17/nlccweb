import { PageHero } from '@modules/common/components/PageHero';
import { Section } from '@modules/common/components/Section';
import { VisitCta } from '@modules/common/components/VisitCta';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { CoreValues } from './components/CoreValues';
import { DisciplePath } from './components/DisciplePath';
import { MissionGrid } from './components/MissionGrid';
import { OrgChart } from './components/OrgChart';
import { Timeline } from './components/Timeline';
import { VisionGrid } from './components/VisionGrid';
import { TIMELINE } from './data/timeline';

export default function AboutPage() {
  useDocumentTitle('About');

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Who we are"
        intro="A church family in Mandaue City since 1996."
        image={IMAGES.pews}
      />
      <Section eyebrow="Where we are going" title="Our vision" tone="tint">
        <VisionGrid />
      </Section>
      <Section eyebrow="Why we exist" title="Our mission">
        <MissionGrid />
      </Section>
      <Section eyebrow="What we value" title="Our core values" tone="dark">
        <CoreValues />
      </Section>
      <Section
        eyebrow="Strategy of making disciples of Christ"
        title="NLCC Commitment Classes"
        tone="tint"
      >
        <DisciplePath />
      </Section>
      <Section eyebrow="How we serve" title="Organizational structure">
        <OrgChart />
      </Section>
      <Section eyebrow="Our journey" title="How we began" tone="tint">
        <Timeline events={TIMELINE} />
      </Section>
      <VisitCta />
    </>
  );
}
