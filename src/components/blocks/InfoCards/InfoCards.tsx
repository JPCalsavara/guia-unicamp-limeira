import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { ButtonAction, InfoCardsBlock } from '@/content/schema';
import { linkProps } from '@/components/blocks/linkProps';
import styles from './InfoCards.module.scss';

type BadgeTone = NonNullable<InfoCardsBlock['items'][number]['badge']>['tone'];

const badgeClass: Record<BadgeTone, string> = {
  danger: styles.badgeNetwork,
  accent: styles.badgeQuota,
  brand: styles.galleryTag,
};

function ActionButton({ action }: { action: ButtonAction }) {
  const Icon = action.icon ? resolveIcon(action.icon) : null;
  const className = action.tone === 'accent' ? `${styles.actionBtn} ${styles.green}` : styles.actionBtn;
  // O icone de link externo ja sinaliza a nova janela quando vem antes do rotulo
  const showTrailing = action.external && action.icon !== 'external-link';
  return (
    <a {...linkProps(action)} className={className}>
      {Icon ? <Icon size={14} aria-hidden="true" /> : null}
      <span>{action.label}</span>
      {showTrailing ? <ExternalLink size={12} aria-hidden="true" /> : null}
    </a>
  );
}

// Cartoes informativos com selo, etapas, link simples ou botoes de acao.
export function InfoCards({ items }: Omit<InfoCardsBlock, 'type'>) {
  return (
    <div className={styles.roomsGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.roomCard}>
          {item.badge ? <span className={badgeClass[item.badge.tone]}>{item.badge.label}</span> : null}
          <h3 className={styles.roomCardTitle}>{item.title}</h3>
          <p className={styles.roomCardText}>{item.text}</p>
          {item.steps ? (
            <ol className={styles.stepList}>
              {item.steps.map((step) => (
                <li key={step.label}>
                  <strong>{step.label}</strong>{` ${step.text}`}
                </li>
              ))}
            </ol>
          ) : null}
          {item.link ? (
            <a {...linkProps(item.link)} className={styles.roomLink}>
              <span>{item.link.label}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : null}
          {item.actions ? (
            <div className={styles.buttonRow}>
              {item.actions.map((action) => (
                <ActionButton key={action.href} action={action} />
              ))}
            </div>
          ) : null}
          {item.related?.map((related) => (
            <div key={related.title} className={styles.relatedCard}>
              <div>
                <h3 className={styles.relatedName}>{related.title}</h3>
                <p className={styles.relatedDesc}>{related.description}</p>
              </div>
              <a {...linkProps(related.action)}>
                <ExternalLink size={16} aria-hidden="true" />
                <span>{related.action.label}</span>
              </a>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
