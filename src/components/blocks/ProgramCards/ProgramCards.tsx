import React from 'react';
import { Award } from 'lucide-react';
import styles from '@/components/blocks/HighlightCards/HighlightCards.module.scss';
import type { ProgramCardsBlock } from '@/content/schema';
import { postgraduateProgramsData } from '@/data/academic';

// Programas de pos-graduacao lidos de src/data/academic, no visual de HighlightCards.
export function ProgramCards({ labels }: Omit<ProgramCardsBlock, 'type' | 'source'>) {
  return (
    <div className={styles.rulesGrid}>
      {postgraduateProgramsData.map((prog) => (
        <div key={prog.id} className={`${styles.ruleCard} ${styles.ruleCardBlue}`}>
          <div className={styles.ruleCardHeader}>
            <div className={styles.ruleIconWrapper}>
              <Award size={18} aria-hidden="true" />
            </div>
            <div>
              <h4 className={styles.ruleTitle}>{prog.name}</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                {prog.degree} • {prog.unit}
              </span>
            </div>
          </div>
          <p className={styles.ruleText} style={{ marginTop: '0.75rem' }}>
            {prog.description}
          </p>
          <div style={{ marginTop: '1rem' }}>
            <strong style={{ fontSize: '0.8125rem', color: 'var(--color-text)' }}>{labels.researchLines}</strong>
            <ul style={{ margin: '0.5rem 0 0 1.25rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
              {prog.researchLines.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </div>
          <p className={styles.ruleText} style={{ marginTop: '0.75rem', fontSize: '0.8125rem', fontStyle: 'italic' }}>
            {`${labels.admission} `}
            {prog.selectionProcess}
          </p>
        </div>
      ))}
    </div>
  );
}
