import React from 'react';
import { ExternalLink, Youtube } from 'lucide-react';
import type { VideoCardsBlock } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './VideoCards.module.scss';

// Aulas em video recomendadas com acao para assistir.
export function VideoCards({ id, items }: Omit<VideoCardsBlock, 'type'>) {
  return (
    <div id={id} className={styles.cvVideosGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.cvVideoCard}>
          <div>
            <div className={styles.cvVideoHeader}>
              <span className={styles.cvVideoBadge}>{item.badge}</span>
              <Youtube size={18} className={styles.youtubeIcon} aria-hidden="true" />
            </div>
            <h3 className={styles.cvVideoTitle}>{item.title}</h3>
            <p className={styles.cvVideoDesc}>{item.text}</p>
          </div>
          <a {...linkProps(item.action)} className={styles.cvVideoBtn}>
            <Youtube size={15} aria-hidden="true" />
            <span>{item.action.label}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
