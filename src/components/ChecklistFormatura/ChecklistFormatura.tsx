'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, ExternalLink, Award, RotateCcw } from 'lucide-react';
import { graduationChecklistData } from '@/data/academic';
import styles from './ChecklistFormatura.module.scss';
import text from '@/content/ui/checklistFormatura.json';
import { fillTemplate } from '@/content/template';

const STORAGE_KEY = 'ft_checklist_graduation';

export function ChecklistFormatura() {
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCompletedItems(JSON.parse(saved));
      }
    } catch {
      // Ignora erro de leitura
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const toggleItem = (id: string) => {
    setCompletedItems((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignora erro de gravacao
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCompletedItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora erro
    }
  };

  const total = graduationChecklistData.length;
  const count = completedItems.length;
  const percentage = Math.round((count / total) * 100);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <Award size={22} className={styles.awardIcon} />
          <div>
            <h3 className={styles.title}>{text.title}</h3>
            <p className={styles.subtitle}>
              {text.subtitle}
            </p>
          </div>
        </div>

        <div className={styles.headerActions}>
          {count > 0 && (
            <button
              onClick={resetChecklist}
              className={styles.resetButton}
              title={text.reset.title}
            >
              <RotateCcw size={14} />
              <span>{text.reset.label}</span>
            </button>
          )}

          <a
            href={text.gradeLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.gradeButton}
          >
            <span>{text.gradeLink.label}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

        <div className={styles.progressArea}>
          <div className={styles.progressText}>
            <span className={styles.progressLabel}>{text.progress.label}</span>
            <span className={styles.progressCount}>{fillTemplate(text.progress.count, { feitos: count, total, pct: percentage })}</span>
          </div>
          <div
            className={styles.progressBar}
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={text.progress.ariaLabel}
          >
            <div className={styles.progressFill} style={{ width: `${percentage}%` }} />
          </div>
        </div>

        <div className={styles.list} role="group" aria-label={text.listAriaLabel}>
          {graduationChecklistData.map((item) => {
            const isDone = completedItems.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={isDone}
                onClick={() => toggleItem(item.id)}
                className={`${styles.item} ${isDone ? styles.itemDone : ''}`}
                aria-label={fillTemplate(text.itemAriaLabel, { titulo: item.title, descricao: item.description })}
              >
                <div className={styles.checkButton} aria-hidden="true">
                  {isDone ? (
                    <CheckCircle2 size={22} className={styles.checkedIcon} />
                  ) : (
                    <Circle size={22} className={styles.uncheckedIcon} />
                  )}
                </div>

                <div className={styles.itemContent}>
                  <h4 className={styles.itemTitle}>{item.title}</h4>
                  <p className={styles.itemDesc}>{item.description}</p>
                  <p className={styles.itemDetail}>{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
  );
}
