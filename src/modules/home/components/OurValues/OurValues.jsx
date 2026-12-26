import { FeatureGrid } from '@modules/common/components/FeatureGrid';
import { Section } from '@modules/common/components/Section';
import { CORE_VALUES } from '@modules/common/constants/identity';

export function OurValues() {
  return (
    <Section eyebrow="Why New Life" title="What We Value">
      <FeatureGrid items={CORE_VALUES} />
    </Section>
  );
}
