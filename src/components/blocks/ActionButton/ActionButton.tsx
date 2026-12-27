import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { resolveIcon, type IconKey } from '@/content/icons';
import type { LinkAction } from '@/content/schema';
import styles from './ActionButton.module.scss';

export type ActionButtonVariant = 'primary' | 'secondary' | 'link';

// Botao de acao dos blocos de conteudo. Links internos usam o roteador e
// recebem seta; externos abrem em nova janela e recebem o icone de saida.
export function ActionButton({
  action,
  variant = 'primary',
  icon,
}: {
  action: LinkAction;
  variant?: ActionButtonVariant;
  icon?: IconKey;
}) {
  const Leading = icon ? resolveIcon(icon) : null;
  const Trailing = action.external ? ExternalLink : ArrowRight;
  const content = (
    <>
      {Leading ? <Leading size={14} aria-hidden="true" /> : null}
      <span>{action.label}</span>
      <Trailing size={14} aria-hidden="true" />
    </>
  );
  const className = `${styles.button} ${styles[variant]}`;
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" aria-label={action.ariaLabel} className={className}>
        {content}
      </a>
    );
  }
  return (
    <Link href={action.href} aria-label={action.ariaLabel} className={className}>
      {content}
    </Link>
  );
}

// Grupo de acoes: a primeira e a principal, as demais secundarias.
export function ActionRow({ actions }: { actions: LinkAction[] }) {
  if (actions.length === 0) return null;
  return (
    <div className={styles.row}>
      {actions.map((action, index) => (
        <ActionButton key={action.href} action={action} variant={index === 0 ? 'primary' : 'secondary'} />
      ))}
    </div>
  );
}
