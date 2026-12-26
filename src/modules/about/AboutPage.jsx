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
        title="Who We Are"
        intro="A church family in Mandaue City since 1996."
        image={IMAGES.pews}
      />
      <Section eyebrow="Where we are going" title="Our Vision" tone="tint">
        <VisionGrid />
      </Section>
      <Section eyebrow="Why we exist" title="Our Mission">
        <MissionGrid />
      </Section>
      <Section eyebrow="What we value" title="Our Core Values" tone="dark">
        <CoreValues />
      </Section>
      <Section
        eyebrow="Strategy of making disciples of Christ"
        title="NLCC Commitment Classes"
        tone="tint"
      >
        <DisciplePath />
      </Section>
      <Section eyebrow="How we serve" title="Organizational Structure">
        <OrgChart />
      </Section>
      <Section eyebrow="Our journey" title="How We Began" tone="tint">
        <Timeline events={TIMELINE} />
      </Section>
      <VisitCta />
    </>
  );
}
