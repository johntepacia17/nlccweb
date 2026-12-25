import { Reveal } from '@modules/common/components/Reveal';
import { Section } from '@modules/common/components/Section';
import { IMAGES } from '@modules/common/constants/images';
import styles from './SundayExperience.module.css';

const MOMENTS = [
  { title: 'Christ-centered worship', text: 'We sing, pray and give thanks together, with our eyes on Jesus.', image: IMAGES.worship },
  { title: 'Teaching from the Word', text: 'We open the Bible to hear what God says and live it out.', image: IMAGES.pulpit },
  { title: 'A welcoming family', text: 'We make room for newcomers and help one another grow as disciples.', image: IMAGES.pews },
];

export function SundayExperience() {
  return (
    <Section eyebrow="On Sunday" title="What you'll experience">
      <div className={styles.grid}>
        {MOMENTS.map((moment, index) => (
          <Reveal key={moment.title} delay={index * 0.12}>
            <Moment {...moment} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Moment({ title, text, image }) {
  return (
    <figure className={styles.moment}>
      <div className={styles.frame}>
        <img src={image.src} alt={image.alt} loading="lazy" />
      </div>
      <figcaption>
        <h3>{title}</h3>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
