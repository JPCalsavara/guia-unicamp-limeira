import React from 'react';
import type { NumberedStepsBlock } from '@/content/schema';
import styles from './NumberedSteps.module.scss';

// Etapas numeradas lado a lado.
export function NumberedSteps({ items }: Omit<NumberedStepsBlock, 'type'>) {
  return (
    <div className={styles.timelineSteps}>
      {items.map((item, index) => (
        <div key={item.title} className={styles.stepCard}>
          <div className={styles.stepNumber}>{index + 1}</div>
          <h4 className={styles.stepTitle}>{item.title}</h4>
          <p className={styles.stepDesc}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
