import React from 'react';
import type { PhaseCardsBlock } from '@/content/schema';
import styles from './PhaseCards.module.scss';

// Cartoes de fases de um processo com selo, titulo e descricao.
export function PhaseCards({ items }: Omit<PhaseCardsBlock, 'type'>) {
  return (
    <div className={styles.exchangeGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.exchangePhaseCard}>
          <span className={styles.exchangePhaseBadge}>{item.badge}</span>
          <h4 className={styles.exchangePhaseTitle}>{item.title}</h4>
          <p className={styles.exchangePhaseDesc}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
