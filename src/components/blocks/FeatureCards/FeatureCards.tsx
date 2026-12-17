import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { FeatureCardsBlock, FeatureTone } from '@/content/schema';
import styles from './FeatureCards.module.scss';

const toneClass: Record<FeatureTone, string> = {
  brand: styles.blue,
  accent: styles.green,
  purple: styles.purple,
  amber: styles.amber,
};

// Cartoes de destaque com icone e selo na mesma cor.
export function FeatureCards({ items }: Omit<FeatureCardsBlock, 'type'>) {
  return (
    <div className={styles.libraryGrid}>
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        const tone = toneClass[item.tone];
        return (
          <div key={item.title} id={item.id} className={styles.libraryCard}>
            <div className={styles.libraryCardHeader}>
              <div className={`${styles.libraryIconWrapper} ${tone}`}>
                <Icon size={20} aria-hidden="true" />
              </div>
              <span className={`${styles.libraryBadge} ${tone}`}>{item.badge}</span>
            </div>
            <h3 className={styles.libraryCardTitle}>{item.title}</h3>
            <p className={styles.libraryCardDesc}>{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}
