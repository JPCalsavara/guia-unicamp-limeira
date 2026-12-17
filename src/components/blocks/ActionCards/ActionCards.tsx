import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { ActionCardsBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './ActionCards.module.scss';

// Cartoes com selo, descricao curta e um botao de acesso.
export function ActionCards({ items }: Omit<ActionCardsBlock, 'type'>) {
  return (
    <div className={styles.libraryActionCardsGrid}>
      {items.map((item) => {
        const Icon = item.action.icon ? resolveIcon(item.action.icon) : null;
        return (
          <div key={item.title} className={styles.libraryActionCard}>
            <div>
              <span className={styles.libraryActionBadge}>{item.badge}</span>
              <h4 className={styles.libraryActionTitle}>{item.title}</h4>
              <p className={styles.libraryActionDesc}>{item.description}</p>
            </div>
            <a {...linkProps(item.action)} className={styles.libraryActionBtn}>
              {Icon ? <Icon size={14} aria-hidden="true" /> : null}
              <span>{item.action.label}</span>
              {/* Rotas do proprio portal indicam navegacao interna */}
              {item.action.href.startsWith('/') ? (
                <ArrowRight size={14} aria-hidden="true" />
              ) : (
                <ExternalLink size={14} aria-hidden="true" />
              )}
            </a>
          </div>
        );
      })}
    </div>
  );
}
