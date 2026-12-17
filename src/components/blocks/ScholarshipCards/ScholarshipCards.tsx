import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import styles from '@/components/blocks/HighlightCards/HighlightCards.module.scss';
import type { ScholarshipCardsBlock } from '@/content/schema';
import { scholarshipTypesData } from '@/data/academic';

// Bolsas de pesquisa lidas de src/data/academic, no visual de HighlightCards.
export function ScholarshipCards({ labels }: Omit<ScholarshipCardsBlock, 'type' | 'source'>) {
  return (
    <div className={styles.rulesGrid}>
      {scholarshipTypesData.map((s, idx) => (
        <div key={idx} className={`${styles.ruleCard} ${idx === 0 ? styles.ruleCardGreen : styles.ruleCardPurple}`}>
          <div className={styles.ruleCardHeader}>
            <div className={styles.ruleIconWrapper}>
              <CheckCircle2 size={18} aria-hidden="true" />
            </div>
            <div>
              <h4 className={styles.ruleTitle}>
                {`${labels.prefix} `}
                {s.agency}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{s.fullName}</span>
            </div>
          </div>
          <p className={styles.ruleText} style={{ marginTop: '0.75rem', fontWeight: 600, color: 'var(--color-accent)' }}>
            {s.monthlyValue}
          </p>
          <p className={styles.ruleText} style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
            {`${labels.duration} `}
            {s.duration}
          </p>
          <p
            className={styles.ruleText}
            style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}
          >
            {`${labels.requirements} `}
            {s.requirements}
          </p>
        </div>
      ))}
    </div>
  );
}
