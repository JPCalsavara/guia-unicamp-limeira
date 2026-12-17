import React from 'react';
import type { ShowcaseBlock } from '@/content/schema';
import styles from './Showcase.module.scss';

// Vitrine com titulo e descricao que agrupa grades de cartoes.
export function Showcase({
  id,
  title,
  description,
  style,
  children,
}: Omit<ShowcaseBlock, 'type' | 'blocks' | 'spacing'> & { style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div id={id} className={styles.fairsContainer} style={style}>
      <div className={styles.fairsSubHeader}>
        <h3 className={styles.fairsSubTitle}>{title}</h3>
        <p className={styles.fairsSubDesc}>{description}</p>
      </div>
      {children}
    </div>
  );
}
