import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { DirectoryCardsBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './DirectoryCards.module.scss';

// Diretorio de servicos externos com descricao e botao de acesso.
export function DirectoryCards({ items }: Omit<DirectoryCardsBlock, 'type'>) {
  return (
    <div className={styles.realtorsGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.realtorCard}>
          <div>
            <h3 className={styles.realtorName}>{item.title}</h3>
            <p className={styles.realtorDesc}>{item.description}</p>
          </div>
          <a {...linkProps(item.action)} className={styles.realtorActionBtn}>
            <span>{item.action.label}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
