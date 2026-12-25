import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

// Current slide index, advancing on a timer unless paused or motion is reduced.
export function useSlideshow(length, delay = 6000) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const canAutoplay = !useReducedMotion();

  const goTo = (next) => setIndex((next + length) % length);

  useEffect(() => {
    if (isPaused || !canAutoplay) return undefined;
    // Restarts whenever the index changes, so manual picks get the full delay.
    const timer = setTimeout(() => setIndex((index + 1) % length), delay);
    return () => clearTimeout(timer);
  }, [index, isPaused, canAutoplay, length, delay]);

  return {
    index,
    goTo,
    isPaused,
    canAutoplay,
    togglePause: () => setIsPaused((paused) => !paused),
  };
}
