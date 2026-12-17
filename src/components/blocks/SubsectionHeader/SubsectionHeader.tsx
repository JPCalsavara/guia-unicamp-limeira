import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { SubsectionHeaderBlock } from '@/content/schema';
import styles from './SubsectionHeader.module.scss';

// Cabecalho de subsecao com icone, titulo e subtitulo.
export function SubsectionHeader({ icon, title, subtitle }: Omit<SubsectionHeaderBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div className={styles.header}>
      <Icon size={20} className={styles.icon} />
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
    </div>
  );
}
