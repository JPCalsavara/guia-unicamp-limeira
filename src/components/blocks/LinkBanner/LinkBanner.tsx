import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { LinkBannerBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './LinkBanner.module.scss';

// Faixa de encaminhamento com titulo, descricao e um botao principal.
export function LinkBanner({
  title,
  description,
  action,
  style,
}: Omit<LinkBannerBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  return (
    <div className={styles.gradeLinkBox} style={style}>
      <div>
        <span className={styles.gradeLinkTitle}>{title}</span>
        <span className={styles.gradeLinkDesc}>{description}</span>
      </div>
      <a {...linkProps(action)} className={styles.gradeButton}>
        <span>{action.label}</span>
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    </div>
  );
}
