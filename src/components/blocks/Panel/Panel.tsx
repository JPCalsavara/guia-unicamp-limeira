import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { PanelBlock } from '@/content/schema';
import { ActionButton } from '@/components/blocks/ActionButton/ActionButton';
import styles from './Panel.module.scss';

type PanelProps = Omit<PanelBlock, 'type' | 'blocks' | 'spacing'> & {
  style?: React.CSSProperties;
  children: React.ReactNode;
};

// Agrupa blocos sob uma ancora. card envolve em caixa, divided abre com uma
// divisoria e plain nao desenha moldura. O cabecalho aparece quando ha titulo.
export function Panel({
  id,
  variant = 'card',
  headingLevel = 'h3',
  icon,
  title,
  subtitle,
  tags,
  actions,
  style,
  children,
}: PanelProps) {
  const Heading = headingLevel;
  const Icon = icon ? resolveIcon(icon) : null;
  return (
    <div id={id} className={`${styles.panel} ${styles[variant]}`} style={style}>
      {title ? (
        <div className={styles.header}>
          <div className={styles.heading}>
            {Icon ? <Icon size={22} className={styles.icon} aria-hidden="true" /> : null}
            <div className={styles.headingText}>
              <Heading className={`${styles.title} ${styles[headingLevel]}`}>{title}</Heading>
              {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
              {tags ? (
                <div className={styles.tags}>
                  {tags.map((tag) => (
                    <span key={tag.label} className={`${styles.tag} ${styles[`tag-${tag.tone}`]}`}>
                      {tag.label}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
          {actions ? (
            <div className={styles.actions}>
              {actions.map((action, index) => (
                <ActionButton
                  key={action.href}
                  action={action}
                  icon={action.icon}
                  variant={index === 0 ? 'primary' : 'secondary'}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
