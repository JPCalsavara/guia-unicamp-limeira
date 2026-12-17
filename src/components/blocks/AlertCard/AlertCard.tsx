'use client';

import React from 'react';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { resolveIcon } from '@/content/icons';
import type { AlertCardBlock } from '@/content/schema';
import { useTopicTracker } from '@/hooks/useTopicTracker';
import styles from './AlertCard.module.scss';

type AlertCardProps = Omit<AlertCardBlock, 'type'>;

function AlertCardBody({
  id,
  icon,
  title,
  subtitle,
  text,
  share,
  cardRef,
}: Omit<AlertCardProps, 'track'> & { cardRef?: React.Ref<HTMLDivElement> }) {
  const Icon = resolveIcon(icon);
  return (
    <div id={id} ref={cardRef} className={styles.prog1AlertCard}>
      <div className={styles.prog1AlertHeader}>
        <Icon size={24} className={styles.prog1AlertIcon} aria-hidden="true" />
        <div>
          <h3 className={styles.prog1AlertTitle}>{title}</h3>
          <p className={styles.prog1AlertSubtitle}>{subtitle}</p>
        </div>
      </div>
      <p className={styles.prog1AlertText}>{text}</p>
      {share ? (
        <ShareWhatsAppButton title={share.title} sectionId={share.sectionId} customMessage={share.message} />
      ) : null}
    </div>
  );
}

function TrackedAlertCard({ track, ...props }: AlertCardProps & { track: NonNullable<AlertCardProps['track']> }) {
  const { ref } = useTopicTracker(track);
  return <AlertCardBody {...props} cardRef={ref as React.Ref<HTMLDivElement>} />;
}

// Alerta critico com titulo, subtitulo e compartilhamento opcional.
export function AlertCard({ track, ...props }: AlertCardProps) {
  return track ? <TrackedAlertCard track={track} {...props} /> : <AlertCardBody {...props} />;
}
