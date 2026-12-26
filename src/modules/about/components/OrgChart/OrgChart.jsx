import { motion, useReducedMotion } from 'motion/react';
import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { ministryColors } from '@modules/common/constants/ministryColors';
import { CANVAS, CONNECTORS, MINISTRIES, OFFICES } from '../../data/structure';
import styles from './OrgChart.module.css';

const EASE = [0.22, 1, 0.36, 1];
const STEP = 0.22;

// Lines are uncovered from the top down while the boxes follow, level by level.
const lines = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 7 * STEP, ease: 'linear' } },
};
const box = {
  hidden: { opacity: 0, y: 20, scale: 0.92 },
  visible: (level) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: level * STEP, ease: EASE },
  }),
};

const percent = (value, total) => `${(value / total) * 100}%`;
const place = ({ x, y, w, h }) => ({
  '--left': percent(x - w / 2, CANVAS.width),
  '--top': percent(y - h / 2, CANVAS.height),
  '--width': percent(w, CANVAS.width),
  '--height': percent(h, CANVAS.height),
});

export function OrgChart() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.chart}
      style={{ '--ratio': `${CANVAS.width} / ${CANVAS.height}` }}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.svg
        className={styles.lines}
        viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
        variants={lines}
        aria-hidden="true"
      >
        <ellipse className={styles.ring} cx="500" cy="480" rx="497" ry="442" />
        {CONNECTORS.map(({ style, d }) => (
          <path key={d} className={styles[style]} d={d} />
        ))}
      </motion.svg>
      {OFFICES.map((office) => (
        <Box key={office.id} {...office} />
      ))}
      <h3 className={styles.group}>Ministries Under the Senior Pastor</h3>
      <ul className={styles.ministries}>
        {MINISTRIES.map((ministry) => (
          <li key={ministry.id}>
            <Box {...ministry} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function Box({ id, title, note, level, ...position }) {
  const isMinistry = MINISTRIES.some((ministry) => ministry.id === id);

  return (
    <motion.div
      className={`${styles.node} ${styles[id] ?? ''} ${note ? styles.branch : ''}`}
      style={{ ...place(position), ...(isMinistry ? ministryColors(id) : {}) }}
      variants={box}
      custom={level}
    >
      <div className={styles.card}>
        <MinistryIcon id={id} className={styles.icon} />
        <p className={styles.title}>{title}</p>
        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
    </motion.div>
  );
}
