import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { RoadmapCardsBlock } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './RoadmapCards.module.scss';

// Cartoes de roteiro com selo, descricao e link no rodape.
export function RoadmapCards({
  iconSize = 12,
  items,
  style,
}: Omit<RoadmapCardsBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  return (
    <div className={styles.roadmapCardsGrid} style={style}>
      {items.map((item) => (
        <div key={item.title} id={item.id} className={styles.roadmapCard}>
          <div className={styles.roadmapCardHeader}>
            <span className={styles.roadmapBadge}>{item.badge}</span>
            <h3 className={styles.roadmapCardTitle}>{item.title}</h3>
            <p className={styles.roadmapCardDesc}>{item.text}</p>
          </div>
          <div className={styles.roadmapCardFooter}>
            <a {...linkProps(item.action)} className={styles.cardInlineLink}>
              <span>{item.action.label}</span>
              <ExternalLink size={iconSize} aria-hidden="true" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
