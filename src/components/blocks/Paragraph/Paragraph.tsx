import React from 'react';
import type { ParagraphBlock } from '@/content/schema';
import { renderEmphasis } from '@/components/blocks/renderEmphasis';
import styles from './Paragraph.module.scss';

// Paragrafo corrido de uma secao.
export function Paragraph({ text, style }: Omit<ParagraphBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  return (
    <p className={styles.ruleText} style={style}>
      {renderEmphasis(text)}
    </p>
  );
}
