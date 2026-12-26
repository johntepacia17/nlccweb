import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import styles from './PageHero.module.css';

const container = { visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

// Full-width photo header with a staged text reveal and slow parallax.
export function PageHero({ eyebrow, title, intro, image, size = 'medium', children }) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const offset = useTransform(scrollY, [0, 800], [0, 160]);

  return (
    <header className={`${styles.hero} ${styles[size]} ${image.clearTop ? styles.clearTop : ''}`}>
      <motion.img
        className={styles.image}
        src={image.src}
        alt=""
        style={{ y: reduceMotion ? 0 : offset, objectPosition: image.position }}
      />
      <motion.div
        className={`container ${styles.content}`}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={styles.eyebrow} variants={item}>
          {eyebrow}
        </motion.p>
        <motion.h1 variants={item}>{title}</motion.h1>
        {intro ? (
          <motion.p className={styles.intro} variants={item}>
            {intro}
          </motion.p>
        ) : null}
        {children ? <motion.div variants={item}>{children}</motion.div> : null}
      </motion.div>
    </header>
  );
}
