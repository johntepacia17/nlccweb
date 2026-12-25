import { FeatureGrid } from '@modules/common/components/FeatureGrid';
import { Section } from '@modules/common/components/Section';
import { CHURCH } from '@modules/common/constants/church';

const REASONS = [
  { title: 'Grow together', text: 'Faith grows best alongside others who are learning to follow Jesus.' },
  { title: 'Centered on Christ', text: 'Jesus is the reason we gather and the message we share.' },
  { title: 'Close to home', text: `We meet in Bakilid, right here in ${CHURCH.city}.` },
  { title: 'A living hope', text: 'In Christ there is new life, today and for eternity.' },
];

export function WhyNewLife() {
  return (
    <Section eyebrow="Why New Life" title="A place to belong">
      <FeatureGrid items={REASONS} />
    </Section>
  );
}
