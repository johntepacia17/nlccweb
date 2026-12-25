import { Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { useLocation, useRoutes } from 'react-router';
import { ErrorBoundary } from '@modules/common/components/ErrorBoundary';
import { Layout } from '@modules/common/components/Layout';
import { PageTransition } from '@modules/common/components/PageTransition';
import { ROUTES } from './routes';

// Runs between the old page fading out and the new one fading in.
function showNewPageFromTop() {
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

export function App() {
  const location = useLocation();
  const page = useRoutes(ROUTES, location);

  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <AnimatePresence mode="wait" onExitComplete={showNewPageFromTop}>
          <PageTransition key={location.pathname}>
            <ErrorBoundary>
              <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>{page}</Suspense>
            </ErrorBoundary>
          </PageTransition>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}
