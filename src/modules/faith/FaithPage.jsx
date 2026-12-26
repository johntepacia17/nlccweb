import { PageHero } from '@modules/common/components/PageHero';
import { Section } from '@modules/common/components/Section';
import { VisitCta } from '@modules/common/components/VisitCta';
import { IMAGES } from '@modules/common/constants/images';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { StatementList } from './components/StatementList';
import { STATEMENTS_OF_FAITH } from './data/statements';

export default function FaithPage() {
  useDocumentTitle('Statements of Faith');

  return (
    <>
      <PageHero
        eyebrow="What we believe"
        title="Statements of Faith"
        image={IMAGES.pulpit}
      />
      <Section>
        <StatementList statements={STATEMENTS_OF_FAITH} />
      </Section>
      <VisitCta />
    </>
  );
}
