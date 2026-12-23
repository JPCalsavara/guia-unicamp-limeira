'use client';

import React from 'react';
import { Copy, Check, Sparkles, ExternalLink } from 'lucide-react';
import { geminiSyllabusPrompt } from '@/data/prompts';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import styles from './PromptBox.module.scss';
import text from '@/content/ui/promptBox.json';

export function PromptBox() {
  const { copied, copy } = useClipboardCopy();

  const handleCopy = () => {
    copy(geminiSyllabusPrompt);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <div className={styles.iconBox}>
            <Sparkles size={18} aria-hidden="true" />
          </div>
          <div>
            <h2 className={styles.title}>{text.title}</h2>
            <p className={styles.subtitle}>
              {text.subtitle}
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleCopy}
            className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
            aria-label={text.copyAriaLabel}
            aria-live="polite"
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? text.copied : text.copy}</span>
          </button>
          <a
            href={text.studio.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.studioLink}
            aria-label={text.studio.ariaLabel}
          >
            <span>{text.studio.label}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles.promptArea}>
        <pre className={styles.pre}>
          <code>{geminiSyllabusPrompt}</code>
        </pre>
      </div>

      <div className={styles.steps}>
        <h3 className={styles.stepsTitle}>{text.stepsTitle}</h3>
        <ol className={styles.stepsList}>
          {text.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
