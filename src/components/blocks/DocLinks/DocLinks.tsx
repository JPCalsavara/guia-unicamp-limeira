import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { DocLinksBlock } from '@/content/schema';
import styles from './DocLinks.module.scss';

// Links compactos para documentos oficiais.
export function DocLinks({ items }: Omit<DocLinksBlock, 'type'>) {
  return (
    <div className={styles.potsdamDocsGrid}>
      {items.map((item) => (
        <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.potsdamDocCard}>
          <div className={styles.potsdamDocInfo}>
            <span className={styles.potsdamDocName}>{item.title}</span>
            <span className={styles.potsdamDocDesc}>{item.description}</span>
          </div>
          <ExternalLink size={16} className={styles.potsdamIcon} />
        </a>
      ))}
    </div>
  );
}
