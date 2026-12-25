import { Button } from '@modules/common/components/Button';
import { FeatureGrid } from '@modules/common/components/FeatureGrid';
import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';

const HIGHLIGHTS = [
  { title: 'The Bible', text: 'Scripture is our final authority for faith and life.' },
  { title: 'The Gospel', text: 'We are saved by grace alone, through faith in Jesus Christ.' },
  { title: 'The Church', text: 'Believers belong together, worshiping, growing and serving.' },
];

export function BeliefsPreview() {
  return (
    <Section eyebrow="What we believe" title="Rooted in the Word of God" tone="tint">
      <FeatureGrid items={HIGHLIGHTS} />
      <Reveal>
        <Button to="/beliefs">Read our core beliefs</Button>
      </Reveal>
    </Section>
  );
}
