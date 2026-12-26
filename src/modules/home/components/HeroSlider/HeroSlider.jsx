import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@modules/common/components/Button';
import { PageHero } from '@modules/common/components/PageHero';
import { useSlideshow } from '../../hooks/useSlideshow';
import styles from './HeroSlider.module.css';

export function HeroSlider({ slides }) {
  const slideshow = useSlideshow(slides.length);
  const { action, ...hero } = slides[slideshow.index];
  usePreloadedImages(slides);

  return (
    <section className={styles.slider} aria-roledescription="carousel" aria-label="Highlights">
      {/* Slides share one grid cell so they can cross-fade. */}
      <div className={styles.stage}>
        <AnimatePresence>
          <motion.div
            key={slideshow.index}
            className={styles.slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            <PageHero {...hero} size="large">
              {action ? <Button to={action.to}>{action.label}</Button> : null}
            </PageHero>
          </motion.div>
        </AnimatePresence>
      </div>
      <SliderControls count={slides.length} {...slideshow} />
    </section>
  );
}

function usePreloadedImages(slides) {
  useEffect(() => {
    slides.forEach(({ image }) => {
      new Image().src = image.src;
    });
  }, [slides]);
}

function SliderControls({ count, index, goTo, isPaused, canAutoplay, togglePause }) {
  return (
    <div className={`container ${styles.controls}`}>
      <button type="button" className={styles.button} onClick={() => goTo(index - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="visually-hidden">Previous slide</span>
      </button>
      {Array.from({ length: count }, (_, slide) => (
        <button
          key={slide}
          type="button"
          className={styles.dot}
          aria-label={`Show slide ${slide + 1}`}
          aria-current={slide === index ? 'true' : undefined}
          onClick={() => goTo(slide)}
        />
      ))}
      <button type="button" className={styles.button} onClick={() => goTo(index + 1)}>
        <span aria-hidden="true">›</span>
        <span className="visually-hidden">Next slide</span>
      </button>
      {canAutoplay ? (
        <button type="button" className={styles.pause} onClick={togglePause}>
          {isPaused ? 'Play' : 'Pause'}
        </button>
      ) : null}
    </div>
  );
}
