import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { LinkAction, LinkPanelBlock } from '@/content/schema';
import styles from './LinkPanel.module.scss';

function PanelButton({ action, className }: { action: LinkAction; className: string }) {
  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={action.ariaLabel}
      >
        <span>{action.label}</span>
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={action.href} className={className} aria-label={action.ariaLabel}>
      <span>{action.label}</span>
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

// Caixa de encaminhamento para outras paginas e servicos. A primeira acao
// e a principal. Com icone, apresenta um cartao de download.
export function LinkPanel({ icon, title, description, actions }: Omit<LinkPanelBlock, 'type'>) {
  const text = (
    <>
      <span className={styles.gradeLinkTitle}>{title}</span>
      <span className={styles.gradeLinkDesc}>{description}</span>
    </>
  );

  if (icon) {
    const Icon = resolveIcon(icon);
    return (
      <div className={styles.pdfCard}>
        <div className={styles.pdfCardInfo}>
          <div className={styles.pdfIconWrapper}>
            <Icon size={24} aria-hidden="true" />
          </div>
          <div>{text}</div>
        </div>
        <PanelButton action={actions[0]} className={styles.gradeButton} />
      </div>
    );
  }

  return (
    <div className={styles.gradeLinkBox}>
      <div>{text}</div>
      <div className={styles.buttonGroup}>
        {actions.map((action, index) => (
          <PanelButton
            key={action.href}
            action={action}
            className={index === 0 ? styles.gradeButton : styles.gradeButtonSecondary}
          />
        ))}
      </div>
    </div>
  );
}
