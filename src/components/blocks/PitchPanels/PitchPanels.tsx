import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { PitchPanelsBlock } from '@/content/schema';
import styles from './PitchPanels.module.scss';

const toneColor = { brand: 'var(--color-brand)', accent: 'var(--color-accent)' } as const;

// Paineis lado a lado com roteiro em etapas ou lista de perguntas.
export function PitchPanels({ items }: Omit<PitchPanelsBlock, 'type'>) {
  return (
    <div className={styles.pitchColumns}>
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        return (
          <div key={item.title} id={item.id} className={styles.pitchBox}>
            <h3 className={styles.pitchBoxTitle}>
              <Icon size={18} color={toneColor[item.tone]} />
              {item.title}
            </h3>
            {item.steps ? (
              <div className={styles.pitchStepsList}>
                {item.steps.map((step) => (
                  <div key={step.label} className={styles.pitchStepItem}>
                    <strong>{step.label}</strong>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {item.bullets ? (
              <ul className={styles.interviewQuestionsList}>
                {item.bullets.map((bullet) => (
                  <li key={bullet.label}>
                    <strong>{bullet.label}</strong>
                    {` ${bullet.text}`}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
