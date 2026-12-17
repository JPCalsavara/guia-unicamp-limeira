import React from 'react';
import type { RuleCardsBlock } from '@/content/schema';
import styles from './RuleCards.module.scss';

type TagTone = NonNullable<RuleCardsBlock['items'][number]['tag']>['tone'];

// O tom neutro mantem a etiqueta sem cor propria
const tagClass: Record<TagTone, string> = {
  brand: styles.tagBlue,
  accent: styles.tagGreen,
  neutral: '',
};

// Cartoes de regras e orientacoes, com etiqueta opcional ao lado do titulo.
export function RuleCards({ id, items }: Omit<RuleCardsBlock, 'type'>) {
  return (
    <div id={id} className={styles.rulesGrid}>
      {items.map((item) => (
        <div key={item.title} id={item.id} className={styles.ruleCard}>
          {item.tag ? (
            <div className={styles.ruleHeader}>
              <span className={`${styles.pillTag} ${tagClass[item.tag.tone]}`}>{item.tag.label}</span>
              <h3 className={styles.ruleTitle}>{item.title}</h3>
            </div>
          ) : (
            <h3 className={styles.ruleTitle}>{item.title}</h3>
          )}
          <p className={styles.ruleText}>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
