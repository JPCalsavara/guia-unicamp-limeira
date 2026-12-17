import React from 'react';
import type { LeadTextBlock } from '@/content/schema';
import styles from './LeadText.module.scss';

// Paragrafo de abertura de uma secao.
export function LeadText({ text }: Omit<LeadTextBlock, 'type'>) {
  return <p className={styles.libraryIntroText}>{text}</p>;
}
