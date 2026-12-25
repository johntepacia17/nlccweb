import { lazy } from 'react';
import { NotFoundPage } from '@modules/common/components/NotFoundPage';

const HomePage = lazy(() => import('@modules/home/HomePage'));
const AboutPage = lazy(() => import('@modules/about/AboutPage'));
const BeliefsPage = lazy(() => import('@modules/beliefs/BeliefsPage'));
const ContactPage = lazy(() => import('@modules/contact/ContactPage'));

export const ROUTES = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/beliefs', element: <BeliefsPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '*', element: <NotFoundPage /> },
];
