import React from 'react';
import type { CalloutBlock } from '@/content/schema';
import styles from './Callout.module.scss';

// Destaque com borda lateral, titulo e lista de orientacoes rotuladas.
export function Callout({ tone, title, items }: Omit<CalloutBlock, 'type'>) {
  const className = tone === 'accent' ? `${styles.callout} ${styles.accent}` : styles.callout;
  return (
    <div className={className}>
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}</strong>{` ${item.text}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
