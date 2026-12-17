import React from 'react';
import { ExternalLink, Youtube } from 'lucide-react';
import type { ChannelCardsBlock } from '@/content/schema';
import styles from './ChannelCards.module.scss';

// Cartoes de canais de video recomendados com link externo.
export function ChannelCards({ items }: Omit<ChannelCardsBlock, 'type'>) {
  return (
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
          <p className={styles.channelDesc}>{item.description}</p>
          <a
            href={item.action.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelActionBtn}
            aria-label={item.action.ariaLabel}
          >
            <Youtube size={16} />
            <span>{item.action.label}</span>
            <ExternalLink size={12} />
          </a>
        </div>
      ))}
    </div>
  );
}
