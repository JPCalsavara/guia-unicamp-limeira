import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { StrategyPanelBlock } from '@/content/schema';
import styles from './StrategyPanel.module.scss';

// Painel estrategico com titulo de secao e pontos separados por divisoria.
export function StrategyPanel({ icon, title, subtitle, points }: Omit<StrategyPanelBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div className={styles.strategyCard}>
      <div className={styles.strategyHeader}>
        <Icon size={24} className={styles.strategyIcon} />
        <div>
          <h2 className={styles.strategyTitle}>{title}</h2>
          <p className={styles.strategySub}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.strategyBody}>
        {points.map((point) => (
          <div key={point.title} className={styles.strategyPoint}>
            <h3 className={styles.pointTitle}>{point.title}</h3>
            <p className={styles.pointDesc}>{point.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
