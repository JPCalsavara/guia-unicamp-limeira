import React from 'react';
import { Users } from 'lucide-react';
import { TableBsiTads } from '@/components/TableBsiTads/TableBsiTads';
import { InfoCard } from '@/components/InfoCard/InfoCard';
import styles from './BsiTadsModule.module.scss';
import text from '@/content/ui/bsiTadsModule.json';

type BsiTadsVariant = 'ingressantes' | 'academico';

interface BsiTadsModuleProps {
  variant?: BsiTadsVariant;
}

const contextByVariant: Record<BsiTadsVariant, { title: string; body: string; detail: string }> = text.variants;

export function BsiTadsModule({ variant = 'academico' }: BsiTadsModuleProps) {
  const context = contextByVariant[variant];

  return (
    <div className={styles.module}>
      <div className={styles.header}>
        <span className={styles.badge}>
          <Users size={14} aria-hidden="true" />
          <span>{text.badge}</span>
        </span>
        <h2 className={styles.title}>{text.title}</h2>
      </div>

      <InfoCard
        title={context.title}
        body={context.body}
        headingLevel="h3"
        icon={<Users size={20} aria-hidden="true" />}
        detail={context.detail}
        detailLabel={text.detailLabel}
      />

      <TableBsiTads />
    </div>
  );
}
