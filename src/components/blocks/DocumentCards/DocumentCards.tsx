import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import type { DocumentCardsBlock } from '@/content/schema';
import styles from './DocumentCards.module.scss';

// Cartoes de documentos oficiais em PDF.
export function DocumentCards({ items }: Omit<DocumentCardsBlock, 'type'>) {
  return (
    <div className={styles.pdfGrid}>
      {items.map((item) => (
        <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.pdfCard}>
          <div>
            <span className={styles.pdfBadge}>
              <FileText size={14} />
              <span>{item.badge}</span>
            </span>
            <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
              {item.title}
            </h4>
            <p className={styles.pdfCardDesc}>{item.description}</p>
          </div>
          <span className={styles.pdfCardAction}>
            <span>{item.actionLabel}</span>
            <ExternalLink size={14} />
          </span>
        </a>
      ))}
    </div>
  );
}
