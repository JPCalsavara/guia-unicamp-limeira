import React from 'react';
import { Building2, ExternalLink } from 'lucide-react';
import type { IntakeCardsBlock } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './IntakeCards.module.scss';

type Tone = IntakeCardsBlock['items'][number]['frequency']['tone'];

const toneClass: Record<Tone, string> = {
  brand: styles.badgeBlue,
  purple: styles.badgePurple,
  accent: styles.badgeGreen,
  amber: styles.badgeAmber,
  cyan: styles.badgeCyan,
};

// Programas com selo de frequencia de abertura e acao de inscricao.
export function IntakeCards({ items }: Omit<IntakeCardsBlock, 'type'>) {
  return (
    <div className={styles.programsGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.programCard}>
          <div className={styles.programCardTop}>
            <div className={styles.programHeader}>
              <span className={`${styles.programFrequencyBadge} ${toneClass[item.frequency.tone]}`}>
                {item.frequency.label}
              </span>
              <Building2 size={18} className={styles.programIcon} aria-hidden="true" />
            </div>
            <h4 className={styles.programTitle}>{item.title}</h4>
            <p className={styles.programDesc}>{item.text}</p>
          </div>
          <a {...linkProps(item.action)} className={styles.programActionBtn}>
            <span>{item.action.label}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
