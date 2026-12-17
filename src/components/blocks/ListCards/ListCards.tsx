import React from 'react';
import type { ListCardsBlock } from '@/content/schema';
import styles from './ListCards.module.scss';

// Cartoes com titulo, descricao e lista de pontos.
export function ListCards({ id, items }: Omit<ListCardsBlock, 'type'>) {
  return (
    <div id={id} className={styles.avenuesGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.avenueCard}>
          <h3 className={styles.avenueTitle}>{item.title}</h3>
          <p className={styles.avenueDesc}>{item.description}</p>
          <ul className={styles.avenueList}>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
