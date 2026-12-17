import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { ReferenceLinksBlock } from '@/content/schema';
import styles from './ReferenceLinks.module.scss';

// Cartoes de fontes oficiais com o endereco resumido.
export function ReferenceLinks({ items }: Omit<ReferenceLinksBlock, 'type'>) {
  return (
    <div className={styles.refLinksGrid}>
      {items.map((item) => (
        <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.refCard}>
          <div className={styles.refCardHeader}>
            <span className={styles.refCardTitle}>{item.title}</span>
            <ExternalLink size={16} />
          </div>
          <p className={styles.refCardDesc}>{item.description}</p>
          <span className={styles.refCardMeta}>{item.meta}</span>
        </a>
      ))}
    </div>
  );
}
