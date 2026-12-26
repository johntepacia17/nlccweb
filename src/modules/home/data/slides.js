import { CHURCH } from '@modules/common/constants/church';
import { VISION } from '@modules/common/constants/identity';
import { IMAGES } from '@modules/common/constants/images';

export const SLIDES = [
  {
    eyebrow: `A Baptist church in ${CHURCH.city}`,
    title: 'Welcome to New Life',
    intro: `A growing family in Christ in the heart of ${CHURCH.city}.`,
    image: IMAGES.worship,
    action: { to: '/contact', label: 'Plan your visit' },
  },
  {
    eyebrow: 'What we believe',
    title: 'Rooted in God’s Word',
    intro: 'Scripture is our final authority for faith and life.',
    image: IMAGES.bible,
  },
  {
    eyebrow: 'Our vision',
    title: 'A Family to Belong To',
    intro: VISION,
    image: IMAGES.hills,
    action: { to: '/about', label: 'Who we are' },
  },
];
