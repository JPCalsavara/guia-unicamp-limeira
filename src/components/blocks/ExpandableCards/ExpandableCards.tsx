import React from 'react';
import { CardGrid } from '@/components/CardGrid/CardGrid';
import { InfoCard } from '@/components/InfoCard/InfoCard';
import type { ExpandableCardsBlock } from '@/content/schema';

// Cartoes com resumo e detalhe expansivel.
export function ExpandableCards({ id, items }: Omit<ExpandableCardsBlock, 'type'>) {
  return (
    <div id={id}>
      <CardGrid>
        {items.map((item) => (
          <InfoCard
            key={item.title}
            title={item.title}
            headingLevel="h3"
            body={item.body}
            detail={item.detail}
            detailLabel={item.detailLabel}
          />
        ))}
      </CardGrid>
    </div>
  );
}
