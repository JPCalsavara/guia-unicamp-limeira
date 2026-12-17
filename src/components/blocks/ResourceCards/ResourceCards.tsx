import React from 'react';
import { ExternalLink, Lightbulb, Youtube } from 'lucide-react';
import type { ResourceCardsBlock } from '@/content/schema';
import styles from './ResourceCards.module.scss';

type Item = ResourceCardsBlock['items'][number];

const badgeTone: Record<NonNullable<Item['badgeTone']>, string> = {
  accent: styles.green,
  purple: styles.purple,
};

function CardContent({ item }: { item: Item }) {
  const badgeClass = item.badgeTone ? `${styles.channelBadge} ${badgeTone[item.badgeTone]}` : styles.channelBadge;
  return (
    <>
      <div className={styles.channelHeader}>
        {item.icon === 'youtube' ? (
          <Youtube size={20} className={styles.youtubeRedIcon} />
        ) : (
          <Lightbulb size={20} className={styles.toolIcon} />
        )}
        <span className={badgeClass}>{item.badge}</span>
      </div>
      <h4 className={styles.channelTitle}>{item.title}</h4>
      <p className={styles.channelDesc}>{item.description}</p>
      {item.linkLabel ? (
        <span className={styles.channelLinkText}>
          <span>{item.linkLabel}</span>
          <ExternalLink size={12} />
        </span>
      ) : null}
      {item.note ? <span className={styles.channelNoteText}>{item.note}</span> : null}
    </>
  );
}

// Cartoes de recursos de estudo. Com href, o cartao inteiro vira link.
export function ResourceCards({ items }: Omit<ResourceCardsBlock, 'type'>) {
  return (
    <div className={styles.studyChannelsGrid}>
      {items.map((item) =>
        item.href ? (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.studyChannelCard}
          >
            <CardContent item={item} />
          </a>
        ) : (
          <div key={item.title} className={styles.studyChannelCard}>
            <CardContent item={item} />
          </div>
        )
      )}
    </div>
  );
}
