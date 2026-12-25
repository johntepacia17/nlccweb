import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal } from '@modules/common/components/Reveal';
import styles from './BeliefGroup.module.css';

// An accordion that keeps at most one belief open.
export function BeliefGroup({ beliefs }) {
  const [openTitle, setOpenTitle] = useState(null);
  const toggle = (title) => setOpenTitle((current) => (current === title ? null : title));

  return (
    <div>
      {beliefs.map((belief) => (
        <Reveal key={belief.title}>
          <BeliefItem
            belief={belief}
            isOpen={openTitle === belief.title}
            onToggle={() => toggle(belief.title)}
          />
        </Reveal>
      ))}
    </div>
  );
}

function BeliefItem({ belief, isOpen, onToggle }) {
  const id = useId();
  const { title, text, references } = belief;

  return (
    <div className={styles.item}>
      <h3 className={styles.heading}>
        <button
          type="button"
          id={`${id}-button`}
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
        >
          {title}
          <span className={styles.icon} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            className={styles.panel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <p>{text}</p>
            <p className={styles.references}>{references.join(' · ')}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
