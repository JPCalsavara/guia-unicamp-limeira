import React from 'react';
import type { TimelineCardsBlock } from '@/content/schema';
import styles from './TimelineCards.module.scss';

// Linha do tempo em cartoes com periodo, titulo e descricao.
export function TimelineCards({ id, items }: Omit<TimelineCardsBlock, 'type'>) {
  return (
    <div id={id} className={styles.timelineGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.timelineItem}>
          <span className={styles.timelineBadge}>{item.badge}</span>
          <h4 className={styles.timelineTitle}>{item.title}</h4>
          <p className={styles.timelineDesc}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
