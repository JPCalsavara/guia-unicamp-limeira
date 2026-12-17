import React from 'react';
import type { StepCardsBlock } from '@/content/schema';
import { stepDatasets } from '@/content/datasets';
import styles from './StepCards.module.scss';

// Etapas de um procedimento oficial, lidas de um conjunto de src/data.
export function StepCards({ source, badgePrefix }: Omit<StepCardsBlock, 'type'>) {
  return (
    <div className={styles.internshipStepsGrid}>
      {stepDatasets[source].map((step) => (
        <div key={step.stepNumber} className={styles.internshipStepCard}>
          <span className={styles.stepNumberBadge}>
            {`${badgePrefix} `}
            {step.stepNumber}
          </span>
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepDesc}>{step.description}</p>
          <p className={styles.stepDetail}>{step.detail}</p>
        </div>
      ))}
    </div>
  );
}
