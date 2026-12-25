import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { MotionGlobalConfig } from 'motion/react';
import { afterEach, vi } from 'vitest';

MotionGlobalConfig.skipAnimations = true;
// Lazy-loaded pages can take over the 1s default to compile on a busy machine.
configure({ asyncUtilTimeout: 5000 });

// Browser APIs that jsdom does not implement.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = IntersectionObserverStub;
window.scrollTo = vi.fn();
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
});

afterEach(cleanup);
