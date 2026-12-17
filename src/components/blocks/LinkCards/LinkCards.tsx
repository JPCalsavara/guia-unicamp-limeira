import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { LinkCardsBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './LinkCards.module.scss';

// Cartoes com icone, descricao e um ou mais links de servico.
export function LinkCards({ items }: Omit<LinkCardsBlock, 'type'>) {
  return (
    <div className={styles.transportGrid}>
      {items.map((item) => {
        const Icon = resolveIcon(item.icon);
        return (
          <div key={item.title} id={item.id} className={styles.transportCard}>
            <div className={styles.transportHeader}>
              <Icon size={18} aria-hidden="true" />
              <h3 className={styles.transportTitle}>{item.title}</h3>
            </div>
            <p className={styles.transportDesc}>{item.description}</p>
            {item.links.map((link) => (
              <a key={link.href} {...linkProps(link)} className={styles.transportLink}>
                <span>{link.label}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        );
      })}
    </div>
  );
}
