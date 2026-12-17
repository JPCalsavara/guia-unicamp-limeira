import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { PlaceCardsBlock } from '@/content/schema';
import styles from './PlaceCards.module.scss';

// Cartoes de locais com etiqueta, endereco e fatos rotulados.
export function PlaceCards({ items }: Omit<PlaceCardsBlock, 'type'>) {
  return (
    <div className={styles.buildingsGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.buildingCard}>
          <div className={styles.buildingHeader}>
            <span className={styles.buildingTag}>{item.tag}</span>
            <h3 className={styles.buildingTitle}>{item.title}</h3>
            <span className={styles.buildingAddress}>{item.address}</span>
          </div>

          <p className={styles.buildingText}>{item.text}</p>

          <div className={styles.buildingMeta}>
            {item.facts.map((fact) => {
              const Icon = resolveIcon(fact.icon);
              return (
                <div key={fact.label} className={styles.metaRow}>
                  <div className={styles.metaLabelGroup}>
                    <Icon size={14} className={styles.metaIcon} aria-hidden="true" />
                    <strong>{fact.label}</strong>
                  </div>
                  <span>{fact.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
