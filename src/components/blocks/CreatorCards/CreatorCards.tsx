import React from 'react';
import { ExternalLink, Youtube } from 'lucide-react';
import type { CreatorCardsBlock } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './CreatorCards.module.scss';

// Grade de canais recomendados com subtitulo de agrupamento.
export function CreatorCards({ id, title, items }: Omit<CreatorCardsBlock, 'type'>) {
  return (
    <>
      <h3 id={id} className={styles.channelsSubheading}>
        {title}
      </h3>
      <div className={styles.channelsGrid}>
        {items.map((item) => (
          <div key={item.title} className={styles.channelCard}>
            <div className={styles.channelCardHeader}>
              <div>
                <span className={styles.channelBadge}>{item.badge}</span>
                <h3 className={styles.channelTitle}>{item.title}</h3>
              </div>
              <Youtube size={20} className={styles.youtubeIcon} />
            </div>
            <p className={styles.channelDesc}>{item.text}</p>
            <a {...linkProps(item.action)} className={styles.channelActionBtn}>
              <Youtube size={16} />
              <span>{item.action.label}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
