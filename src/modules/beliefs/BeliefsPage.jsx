import { PageHero } from '@modules/common/components/PageHero';
import { Section } from '@modules/common/components/Section';
import { VisitCta } from '@modules/common/components/VisitCta';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { BeliefGroup } from './components/BeliefGroup';
import { BAPTIST_DISTINCTIVES, CORE_DOCTRINES } from './data/beliefs';

export default function BeliefsPage() {
  useDocumentTitle('Beliefs');

  return (
    <>
      <PageHero
        eyebrow="What we believe"
        title="Our Core Beliefs"
        intro="A summary of the beliefs Baptist churches commonly hold, grounded in Scripture."
        image={IMAGES.bible}
        size="large"
      />
      <Section eyebrow="Foundations" title="Core Doctrines">
        <BeliefGroup beliefs={CORE_DOCTRINES} />
      </Section>
      <Section eyebrow="As Baptists" title="Baptist Distinctives" tone="tint">
        <BeliefGroup beliefs={BAPTIST_DISTINCTIVES} />
      </Section>
      <VisitCta />
    </>
  );
}
