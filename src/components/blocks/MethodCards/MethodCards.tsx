import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { MethodCardsBlock } from '@/content/schema';
import styles from './MethodCards.module.scss';

// Cartoes de metodo com introducao e lista de etapas rotuladas.
export function MethodCards({ items }: Omit<MethodCardsBlock, 'type'>) {
  return (
    <div className={styles.methodsGrid}>
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        const List = item.ordered ? 'ol' : 'ul';
        return (
          <div key={item.title} className={styles.methodCard}>
            <div className={styles.methodHeader}>
              <Icon size={22} className={styles.methodIcon} />
              <h3 className={styles.methodTitle}>{item.title}</h3>
            </div>
            <p className={styles.methodText}>{item.intro}</p>
            <List className={styles.methodSteps}>
              {item.steps.map((step) => (
                <li key={step.label}>
                  <strong>{step.label}</strong> {step.text}
                </li>
              ))}
            </List>
          </div>
        );
      })}
    </div>
  );
}
