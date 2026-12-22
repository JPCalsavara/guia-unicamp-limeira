import React from 'react';
import type { ParagraphBlock } from '@/content/schema';
import { renderEmphasis } from '@/components/blocks/renderEmphasis';
import styles from './Paragraph.module.scss';

// Paragrafo corrido de uma secao. A variante lead abre a secao com
// tipografia maior.
export function Paragraph({
  variant,
  text,
  style,
}: Omit<ParagraphBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  return (
    <p className={variant === 'lead' ? styles.lead : styles.text} style={style}>
      {renderEmphasis(text)}
    </p>
  );
}
