import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { ComparisonTableBlock } from '@/content/schema';
import styles from './ComparisonTable.module.scss';

// Tabela de duas colunas que contrapoe uma pratica negativa e uma positiva.
export function ComparisonTable({ ariaLabel, negativeLabel, positiveLabel, rows }: Omit<ComparisonTableBlock, 'type'>) {
  return (
    <div className={styles.practicesTable} role="table" aria-label={ariaLabel}>
      <div className={styles.tableHead} role="rowgroup">
        <div role="row" className={styles.contents}>
          <span className={styles.headBad} role="columnheader">{negativeLabel}</span>
          <span className={styles.headGood} role="columnheader">{positiveLabel}</span>
        </div>
      </div>

      <div role="rowgroup" className={styles.contents}>
        {rows.map((row) => (
          <div key={row.negative} className={styles.tableRow} role="row">
            <div className={styles.badCell} role="cell">
              <XCircle size={18} className={styles.badIcon} aria-hidden="true" />
              <span>{row.negative}</span>
            </div>
            <div className={styles.goodCell} role="cell">
              <CheckCircle2 size={18} className={styles.goodIcon} aria-hidden="true" />
              <span>{row.positive}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
