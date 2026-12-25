import { CHURCH } from '@modules/common/constants/church';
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
    action: { to: '/beliefs', label: 'Our beliefs' },
  },
  {
    eyebrow: 'Who we are',
    title: 'A family to belong to',
    intro: 'Grow together with others who are learning to follow Jesus.',
    image: IMAGES.hills,
    action: { to: '/about', label: 'Our story' },
  },
];
