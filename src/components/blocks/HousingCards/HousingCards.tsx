import React from 'react';
import { AlertCircle, CheckCircle2, MapPin } from 'lucide-react';
import type { HousingCardsBlock } from '@/content/schema';
import styles from './HousingCards.module.scss';

type Item = HousingCardsBlock['items'][number];

const badgeClass: Record<Item['badge']['tone'], string> = {
  indigo: styles.republica,
  amber: styles.pensionato,
  brand: styles.kitnet,
  accent: styles.apartamento,
};

const pointStyle = {
  location: { className: styles.locationPoint, Icon: MapPin },
  pros: { className: styles.prosPoint, Icon: CheckCircle2 },
  cons: { className: styles.consPoint, Icon: AlertCircle },
} as const;

// Cartoes comparativos de modalidades com faixa de preco e pontos avaliados.
export function HousingCards({ items }: Omit<HousingCardsBlock, 'type'>) {
  return (
    <div className={styles.housingGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.housingCard}>
          <div className={styles.housingHeader}>
            <span className={`${styles.housingBadge} ${badgeClass[item.badge.tone]}`}>{item.badge.label}</span>
            <h3 className={styles.housingTitle}>{item.title}</h3>
          </div>

          <div className={styles.priceHighlight}>
            <span className={styles.priceVal}>{item.price.value}</span>
            <span className={styles.priceNote}>{item.price.note}</span>
          </div>

          <div className={styles.housingPoints}>
            {item.points.map((point) => {
              const { className, Icon } = pointStyle[point.kind];
              return (
                <div key={point.kind} className={`${styles.pointItem} ${className}`}>
                  <div className={styles.pointHeader}>
                    <Icon size={14} className={styles.pointIcon} aria-hidden="true" />
                    <strong>{point.label}</strong>
                  </div>
                  <p>{point.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
