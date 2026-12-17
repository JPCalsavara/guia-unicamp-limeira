import React from 'react';
import type { LeadParagraphBlock } from '@/content/schema';
import styles from './LeadParagraph.module.scss';

// Paragrafo de abertura de secao.
export function LeadParagraph({
  variant,
  text,
  style,
}: Omit<LeadParagraphBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  return (
    <p className={variant === 'lead' ? styles.pageDescription : styles.body} style={style}>
      {text}
    </p>
  );
}
