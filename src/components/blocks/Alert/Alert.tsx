import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { AlertBlock } from '@/content/schema';
import styles from './Alert.module.scss';

// Aviso destacado. O tom danger marca alertas criticos com titulo de secao.
export function Alert({ tone, icon, title, text }: Omit<AlertBlock, 'type'>) {
  const Icon = resolveIcon(icon);

  if (tone === 'danger') {
    return (
      <div className={styles.prog1CalouroAlert}>
        <div className={styles.prog1CalouroHeader}>
          <Icon size={20} className={styles.prog1CalouroIcon} aria-hidden="true" />
          <h3 className={styles.prog1CalouroTitle}>{title}</h3>
        </div>
        <p className={styles.prog1CalouroText}>{text}</p>
      </div>
    );
  }

  const toneClass = tone === 'warning' ? styles.alertWarning : styles.alertTip;
  return (
    <div className={`${styles.alertBox} ${toneClass}`}>
      <span className={styles.alertTitle}>
        <Icon size={16} aria-hidden="true" />
        {title}
      </span>
      <p className={styles.alertText}>{text}</p>
    </div>
  );
}
