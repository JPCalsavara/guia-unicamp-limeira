import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { StepGuideBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './StepGuide.module.scss';

// Guia curto com passos numerados e acoes. A primeira acao e a principal.
export function StepGuide({ id, icon, title, subtitle, text, steps, actions }: Omit<StepGuideBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div id={id} className={styles.celLanguageBox}>
      <div className={styles.celHeader}>
        <div className={styles.celIconWrapper}>
          <Icon size={20} aria-hidden="true" />
        </div>
        <div>
          <h4 className={styles.celTitle}>{title}</h4>
          <p className={styles.celSubtitle}>{subtitle}</p>
        </div>
      </div>

      <p className={styles.celText}>{text}</p>

      <div className={styles.celStepsGrid}>
        {steps.map((step, index) => (
          <div key={step.title} className={styles.celStepCard}>
            <span className={styles.celStepNumber}>{index + 1}</span>
            <div>
              <h5 className={styles.celStepTitle}>{step.title}</h5>
              <p className={styles.celStepDesc}>{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.celActionsRow}>
        {actions.map((action, index) => (
          <a
            key={action.href}
            {...linkProps(action)}
            className={index === 0 ? styles.celActionBtnPrimary : styles.celActionBtnSecondary}
          >
            <span>{action.label}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
