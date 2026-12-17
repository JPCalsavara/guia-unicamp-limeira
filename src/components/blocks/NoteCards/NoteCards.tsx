import React from 'react';
import type { NoteCardsBlock } from '@/content/schema';
import styles from './NoteCards.module.scss';

// Notas curtas lado a lado, com titulo e texto.
export function NoteCards({ items }: Omit<NoteCardsBlock, 'type'>) {
  return (
    <div className={styles.neighborhoodsSplit}>
      {items.map((item) => (
        <div key={item.title} className={styles.neighborhoodCard}>
          <h4>{item.title}</h4>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
