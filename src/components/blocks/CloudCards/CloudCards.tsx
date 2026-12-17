import React from 'react';
import type { CloudCardsBlock } from '@/content/schema';
import styles from './CloudCards.module.scss';

// Cartoes curtos de beneficios em grade de tres colunas.
export function CloudCards({ items }: Omit<CloudCardsBlock, 'type'>) {
  return (
    <div className={styles.cloudGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.cloudCard}>
          <h3 className={styles.cloudTitle}>{item.title}</h3>
          <p className={styles.cloudText}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
