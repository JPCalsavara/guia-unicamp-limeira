import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import type { FairCardsBlock } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './FairCards.module.scss';

// Cartoes de eventos divulgados pelo Instagram.
export function FairCards({ items }: Omit<FairCardsBlock, 'type'>) {
  return (
    <div className={styles.fairsGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.fairCard}>
          <div>
            <div className={styles.fairHeader}>
              <span className={styles.fairBadge}>{item.badge}</span>
              <Instagram size={18} className={styles.instagramIcon} aria-hidden="true" />
            </div>
            <h4 className={styles.fairTitle}>{item.title}</h4>
            <p className={styles.fairDesc}>{item.text}</p>
          </div>
          <a {...linkProps(item.action)} className={styles.fairActionBtn}>
            <Instagram size={14} aria-hidden="true" />
            <span>{item.action.label}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
