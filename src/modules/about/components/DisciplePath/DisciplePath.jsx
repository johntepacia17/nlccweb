import { motion, useReducedMotion } from 'motion/react';
import { MinistryIcon } from '@modules/common/components/MinistryIcon';
import { Reveal } from '@modules/common/components/Reveal';
import { MISSION } from '@modules/common/constants/identity';
import { ministryColors } from '@modules/common/constants/ministryColors';
import { CLASSES } from '@modules/common/constants/strategy';
import styles from './DisciplePath.module.css';

// The discipleship loop: 101 → 201 → 301 → 401 → 101, around EXALT.
export function DisciplePath() {
  const { lead } = MISSION;

  return (
    <div className={styles.loop}>
      <Reveal className={styles.hub}>
        <div className={styles.circle} style={ministryColors(lead.id)}>
          <MinistryIcon id={lead.id} />
          <strong>{lead.title}</strong>
          <span>Process of Discipleship</span>
        </div>
      </Reveal>
      <ol className={styles.steps}>
        {CLASSES.map(({ id, number, name, topics }, index) => (
          <li key={id} className={styles[id]} style={ministryColors(id)}>
            <Reveal delay={index * 0.2} className={styles.fill}>
              <div className={styles.card}>
                <div className={styles.head}>
                  <MinistryIcon id={id} />
                  <h3>
                    <span>NLCC {number}</span> {name}
                  </h3>
                </div>
                <ol className={styles.topics}>
                  {topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      {CLASSES.map(({ id }, index) => (
        <Arrow key={id} turn={index} />
      ))}
    </div>
  );
}

// One curve, turned a quarter at a time to fill each corner of the loop.
function Arrow({ turn }) {
  const reduceMotion = useReducedMotion();
  const color = CLASSES[(turn + 1) % CLASSES.length].id;

  return (
    <svg
      className={`${styles.arrow} ${styles[`corner${turn}`]}`}
      style={{ ...ministryColors(color), rotate: `${turn * -90}deg` }}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      {['M75 92 C75 50 52 28 14 28', 'M28 14 L12 28 L28 42'].map((d, part) => (
        <motion.path
          key={d}
          d={d}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 + turn * 0.3 + part * 0.6 }}
        />
      ))}
    </svg>
  );
}
