import React from 'react';
import type { NumberedListBlock } from '@/content/schema';
import styles from './NumberedList.module.scss';

// Lista numerada de itens com titulo e texto, separada do conteudo anterior.
export function NumberedList({ id, title, subtitle, items }: Omit<NumberedListBlock, 'type'>) {
  return (
    <div id={id} className={styles.justificationArea}>
      <h3 className={styles.justTitle}>{title}</h3>
      <p className={styles.justSubtitle}>{subtitle}</p>
      <div className={styles.justGrid}>
        {items.map((item, index) => (
          <div key={item.title} className={styles.justItem}>
            <span className={styles.justNumber}>{index + 1}</span>
            <div>
              <h4 className={styles.justItemTitle}>{item.title}</h4>
              <p className={styles.justItemText}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
