import React from 'react';
import type { TextCardGridBlock } from '@/content/schema';
import styles from './TextCardGrid.module.scss';

// Grade de cartoes com titulo e texto curto.
export function TextCardGrid({ items }: Omit<TextCardGridBlock, 'type'>) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <div key={item.title} className={styles.card}>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.text}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
