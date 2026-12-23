'use client';

import React from 'react';
import { Copy, Check, ExternalLink, FileText, Github } from 'lucide-react';
import { latexResumeTemplate } from '@/data/prompts';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import styles from './LatexCodeBlock.module.scss';
import text from '@/content/ui/latexCodeBlock.json';

export function LatexCodeBlock() {
  const { copied, copy } = useClipboardCopy();

  const handleCopy = () => {
    copy(latexResumeTemplate);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <FileText size={18} />
          <span className={styles.fileName}>{text.fileName}</span>
          <span className={styles.badge}>{text.badge}</span>
        </div>
        <div className={styles.actions}>
          <a
            href={text.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubButton}
          >
            <Github size={14} />
            <span>{text.github.label}</span>
            <ExternalLink size={12} />
          </a>
          <button
            onClick={handleCopy}
            className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
            aria-label={text.copyAriaLabel}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? text.copied : text.copy}</span>
          </button>
          <a
            href={text.overleaf.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.overleafButton}
          >
            <span>{text.overleaf.label}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
      <div className={styles.codeContainer}>
        <pre className={styles.pre}>
          <code>{latexResumeTemplate}</code>
        </pre>
      </div>
    </div>
  );
}
