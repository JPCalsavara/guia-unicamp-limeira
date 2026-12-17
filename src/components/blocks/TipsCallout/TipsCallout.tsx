import React from 'react';
import type { TipsCalloutBlock } from '@/content/schema';
import styles from './TipsCallout.module.scss';

// Destaque com titulo e lista de dicas rotuladas.
export function TipsCallout({ title, items }: Omit<TipsCalloutBlock, 'type'>) {
  return (
    <div className={styles.companyTipsCallout}>
      <h4>{title}</h4>
      <ul className={styles.tipsList}>
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}</strong>
            {` ${item.text}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
