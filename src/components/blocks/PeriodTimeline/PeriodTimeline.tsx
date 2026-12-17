import React from 'react';
import type { PeriodTimelineBlock } from '@/content/schema';
import styles from './PeriodTimeline.module.scss';

// Linha do tempo de periodos com selo, titulo e descricao.
export function PeriodTimeline({ id, headingLevel = 'h3', items }: Omit<PeriodTimelineBlock, 'type'>) {
  const Heading = headingLevel;
  return (
    <div id={id} className={styles.timelineGrid}>
      {items.map((item) => (
        <div key={item.title} id={item.id} className={styles.timelineItem}>
          <span className={styles.periodBadge}>{item.badge}</span>
          <Heading className={styles.timelineTitle}>{item.title}</Heading>
          <p className={styles.timelineDesc}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
