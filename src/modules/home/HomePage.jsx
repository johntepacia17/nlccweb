import { LocationMap } from '@modules/common/components/LocationMap';
import { Section } from '@modules/common/components/Section';
import { VisitCta } from '@modules/common/components/VisitCta';
import { VisitDetails } from '@modules/common/components/VisitDetails';
import { useDocumentTitle } from '@modules/common/hooks/useDocumentTitle';
import { BeliefsPreview } from './components/BeliefsPreview';
import { HeroSlider } from './components/HeroSlider';
import { MissionStrip } from './components/MissionStrip';
import { OurValues } from './components/OurValues';
import { SloganBand } from './components/SloganBand';
import { SundayExperience } from './components/SundayExperience';
import { Welcome } from './components/Welcome';
import { SLIDES } from './data/slides';

export default function HomePage() {
  useDocumentTitle();

  return (
    <>
      <HeroSlider slides={SLIDES} />
      <SloganBand />
      <Section tone="tint">
        <VisitDetails />
      </Section>
      <LocationMap />
      <Welcome />
      <BeliefsPreview />
      <SundayExperience />
      <MissionStrip />
      <OurValues />
      <VisitCta />
    </>
  );
}
