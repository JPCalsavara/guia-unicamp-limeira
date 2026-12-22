'use client';

import React from 'react';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { ActionRow } from '@/components/blocks/ActionButton/ActionButton';
import { renderEmphasis } from '@/components/blocks/renderEmphasis';
import { resolveIcon } from '@/content/icons';
import type { CalloutBlock } from '@/content/schema';
import { useTopicTracker } from '@/hooks/useTopicTracker';
import styles from './Callout.module.scss';

type CalloutProps = Omit<CalloutBlock, 'type' | 'blocks' | 'spacing'> & {
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

function CalloutBody({
  id,
  tone = 'neutral',
  icon,
  title,
  subtitle,
  text,
  items,
  actions,
  share,
  style,
  children,
  boxRef,
}: Omit<CalloutProps, 'track'> & { boxRef?: React.Ref<HTMLDivElement> }) {
  const Icon = icon ? resolveIcon(icon) : null;
  return (
    <div id={id} ref={boxRef} className={`${styles.callout} ${styles[tone]}`} style={style}>
      <div className={styles.header}>
        {Icon ? <Icon size={20} className={styles.icon} aria-hidden="true" /> : null}
        <div className={styles.heading}>
          <h4 className={styles.title}>{title}</h4>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
      </div>
      {text ? <p className={styles.text}>{renderEmphasis(text)}</p> : null}
      {items ? (
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.label}>
              <strong>{item.label}</strong>
              {` ${item.text}`}
            </li>
          ))}
        </ul>
      ) : null}
      {children}
      {actions ? <ActionRow actions={actions} /> : null}
      {share ? (
        <ShareWhatsAppButton title={share.title} sectionId={share.sectionId} customMessage={share.message} />
      ) : null}
    </div>
  );
}

function TrackedCallout({ track, ...props }: CalloutProps & { track: NonNullable<CalloutProps['track']> }) {
  const { ref } = useTopicTracker(track);
  return <CalloutBody {...props} boxRef={ref as React.Ref<HTMLDivElement>} />;
}

// Destaque de uma secao: aviso, dica, orientacao ou encaminhamento. O tom
// define a cor; texto, itens, blocos internos, acoes e compartilhamento sao
// opcionais.
export function Callout({ track, ...props }: CalloutProps) {
  return track ? <TrackedCallout track={track} {...props} /> : <CalloutBody {...props} />;
}
