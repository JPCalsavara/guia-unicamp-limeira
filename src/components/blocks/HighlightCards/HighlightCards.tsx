import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { HighlightCardsBlock, ToneKey } from '@/content/schema';
import styles from './HighlightCards.module.scss';

const toneClass: Record<ToneKey, string> = {
  brand: styles.ruleCardBlue,
  accent: styles.ruleCardGreen,
  purple: styles.ruleCardPurple,
  amber: styles.ruleCardAmber,
};

// Cartoes de destaque com borda de tom e icone opcionais.
export function HighlightCards({
  id,
  headingLevel = 'h3',
  items,
  style,
}: Omit<HighlightCardsBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  const Heading = headingLevel;
  return (
    <div id={id} className={styles.rulesGrid} style={style}>
      {items.map((item) => {
        const Icon = item.icon ? resolveIcon(item.icon) : null;
        const cardClass = item.tone ? `${styles.ruleCard} ${toneClass[item.tone]}` : styles.ruleCard;
        const title = <Heading className={styles.ruleTitle}>{item.title}</Heading>;
        return (
          <div
            key={item.title}
            id={item.id}
            className={cardClass}
            style={item.fullWidth ? { gridColumn: '1 / -1' } : undefined}
          >
            {Icon ? (
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                {title}
              </div>
            ) : (
              title
            )}
            <p className={styles.ruleText}>{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}
