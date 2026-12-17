'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { SkillAction, SkillCardsBlock, ToneKey } from '@/content/schema';
import { linkProps } from '../linkProps';
import styles from './SkillCards.module.scss';

const toneClass: Record<ToneKey, string> = {
  brand: styles.blue,
  accent: styles.green,
  purple: styles.purple,
  amber: styles.amber,
};

const actionToneClass = { accent: styles.green, purple: styles.purple, aws: styles.awsBtn } as const;

function ActionLink({ action }: { action: SkillAction }) {
  const LeadingIcon = action.icon ? resolveIcon(action.icon) : null;
  const TrailingIcon = action.trailingIcon ? resolveIcon(action.trailingIcon) : ExternalLink;
  const className = action.tone ? `${styles.trackActionBtn} ${actionToneClass[action.tone]}` : styles.trackActionBtn;
  // Ancoras internas rolam suavemente ate a secao de destino
  const internalTarget = action.href.startsWith('#') ? action.href.slice(1) : null;
  const onClick = internalTarget
    ? (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        document.getElementById(internalTarget)?.scrollIntoView({ behavior: 'smooth' });
      }
    : undefined;

  return (
    <a {...linkProps(action)} className={className} onClick={onClick}>
      {LeadingIcon ? <LeadingIcon size={14} /> : null}
      <span>{action.label}</span>
      <TrailingIcon size={12} />
    </a>
  );
}

// Cartoes de competencias e trilhas com selo, etiquetas e acoes opcionais.
export function SkillCards({
  columns,
  items,
  style,
}: Omit<SkillCardsBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  const gridStyle = columns === 1 ? { ...style, gridTemplateColumns: '1fr' } : style;
  return (
    <div className={styles.skillsGrid} style={gridStyle}>
      {items.map((item) => {
        const Icon = item.icon ? resolveIcon(item.icon.key) : null;
        const itemClass = item.highlight === 'aws' ? `${styles.skillItem} ${styles.highlightAws}` : styles.skillItem;
        const badgeClass = item.badge?.tone ? `${styles.skillBadge} ${toneClass[item.badge.tone]}` : styles.skillBadge;
        return (
          <div key={item.title} id={item.id} className={itemClass}>
            {Icon && item.icon ? (
              <div className={styles.skillItemHeader}>
                <div className={`${styles.skillIconWrap} ${toneClass[item.icon.tone]}`}>
                  <Icon size={20} aria-hidden="true" />
                </div>
                {item.badge ? <span className={badgeClass}>{item.badge.label}</span> : null}
              </div>
            ) : null}
            <h3 className={styles.skillTitle}>{item.title}</h3>
            <p className={styles.skillDesc}>
              {item.paragraphs.map((paragraph, index) => (
                <React.Fragment key={index}>
                  {index > 0 ? (
                    <>
                      <br />
                      <br />
                    </>
                  ) : null}
                  {paragraph}
                </React.Fragment>
              ))}
            </p>
            {item.tags ? (
              <div className={styles.skillTagsRow}>
                {item.tags.map((tag) => (
                  <span key={tag} className={styles.skillTag}>
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
            {item.actions ? (
              <div className={styles.trackActions}>
                {item.actions.map((action) => (
                  <ActionLink key={action.href} action={action} />
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
