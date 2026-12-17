import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { PanelCalloutBlock } from '@/content/schema';
import tipsStyles from '../TipsCallout/TipsCallout.module.scss';
import actionStyles from '../ActionCard/ActionCard.module.scss';
import { linkProps } from '../linkProps';
import styles from './PanelCallout.module.scss';

// Destaque com cabecalho, acao, texto de apoio e blocos proprios.
export function PanelCallout({
  title,
  subtitle,
  action,
  text,
  style,
  children,
}: Omit<PanelCalloutBlock, 'type' | 'blocks' | 'spacing'> & { style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className={`${tipsStyles.companyTipsCallout} ${styles.panel}`} style={style}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>{title}</h4>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        <a {...linkProps(action)} className={actionStyles.roadmapActionButton}>
          <span>{action.label}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <p className={styles.text}>{text}</p>
      {children}
    </div>
  );
}
