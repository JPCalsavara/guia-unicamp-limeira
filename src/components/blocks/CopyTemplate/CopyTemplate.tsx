'use client';

import React from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { useTopicAction } from '@/components/layout/ContentSection/TopicActionContext';
import type { CopyTemplateBlock } from '@/content/schema';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import styles from './CopyTemplate.module.scss';

// Modelo de texto pronto com botao de copia e compartilhamento opcional.
export function CopyTemplate({
  id,
  title,
  buttonTitle,
  copyLabel,
  copiedLabel,
  template,
  trackAction,
  share,
  style,
}: Omit<CopyTemplateBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  const { copied, copy } = useClipboardCopy();
  const recordInteraction = useTopicAction();

  const handleCopy = () => {
    if (trackAction) recordInteraction?.(trackAction);
    copy(template);
  };

  return (
    <div id={id} className={styles.emailBox} style={style}>
      <div className={styles.emailHeader}>
        <div className={styles.emailHeaderTitle}>
          <Mail size={18} />
          <span>{title}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`${styles.copyEmailBtn} ${copied ? styles.copied : ''}`}
          title={buttonTitle}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre className={styles.emailPre}>{template}</pre>
      {share ? (
        <ShareWhatsAppButton title={share.title} sectionId={share.sectionId} customMessage={share.message} />
      ) : null}
    </div>
  );
}
