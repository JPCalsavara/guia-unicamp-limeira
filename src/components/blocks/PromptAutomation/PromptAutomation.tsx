'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { PromptAutomationBlock } from '@/content/schema';
import { geminiSyllabusPrompt } from '@/data/prompts';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import styles from './PromptAutomation.module.scss';

const prompts: Record<PromptAutomationBlock['prompt'], string> = {
  geminiSyllabusPrompt,
};

// Destaques marcados com **texto** viram negrito.
function renderEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  );
}

// Passo a passo de automacao com botao que copia um prompt pronto.
export function PromptAutomation({
  id,
  icon,
  title,
  subtitle,
  paragraphs,
  stepsTitle,
  steps,
  prompt,
  copy: copyLabels,
  actions,
}: Omit<PromptAutomationBlock, 'type'>) {
  const { copied, copy } = useClipboardCopy();
  const Icon = resolveIcon(icon);

  return (
    <div id={id} className={styles.calendarAutomationBox}>
      <div className={styles.automationHeader}>
        <div className={styles.automationIcon}>
          <Icon size={22} aria-hidden="true" />
        </div>
        <div>
          <h3 className={styles.automationTitle}>{title}</h3>
          <p className={styles.automationSubtitle}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.automationBody}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.automationDesc}>
            {renderEmphasis(paragraph)}
          </p>
        ))}

        <h4 className={styles.stepsMiniTitle}>{stepsTitle}</h4>
        <ol className={styles.automationSteps}>
          {steps.map((step) => (
            <li key={step.label}>
              <strong>{step.label}</strong>{` ${step.text}`}
            </li>
          ))}
        </ol>

        <div className={styles.automationActionRow}>
          <button
            type="button"
            onClick={() => copy(prompts[prompt])}
            className={`${styles.copyPromptBtn} ${copied ? styles.copyPromptCopied : ''}`}
            aria-label={copyLabels.ariaLabel}
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? copyLabels.copiedLabel : copyLabels.label}</span>
          </button>

          {actions.map((action) =>
            action.external ? (
              <a
                key={action.href}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.aiStudioBtn}
                aria-label={action.ariaLabel}
              >
                <span>{action.label}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <Link key={action.href} href={action.href} className={styles.learnMoreBtn} aria-label={action.ariaLabel}>
                <span>{action.label}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}
