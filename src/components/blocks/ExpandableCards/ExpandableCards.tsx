import React from 'react';
import { CardGrid } from '@/components/CardGrid/CardGrid';
import { InfoCard } from '@/components/InfoCard/InfoCard';
import type { ExpandableCardsBlock } from '@/content/schema';

// Cartoes com resumo e detalhe expansivel.
export function ExpandableCards({ id, headingLevel = 'h3', items }: Omit<ExpandableCardsBlock, 'type'>) {
  const grid = (
    <CardGrid>
        {items.map((item) => (
          <InfoCard
            key={item.title}
            title={item.title}
            headingLevel={headingLevel}
            body={item.body}
            detail={item.detail}
            detailLabel={item.detailLabel}
          />
        ))}
    </CardGrid>
  );
  return id ? <div id={id}>{grid}</div> : grid;
}
