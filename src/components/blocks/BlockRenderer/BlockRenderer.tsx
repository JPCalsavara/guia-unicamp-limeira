import React from 'react';
import { PromptBox } from '@/components/PromptBox/PromptBox';
import { ChannelCards } from '@/components/blocks/ChannelCards/ChannelCards';
import { ComparisonTable } from '@/components/blocks/ComparisonTable/ComparisonTable';
import { MethodCards } from '@/components/blocks/MethodCards/MethodCards';
import { TextCardGrid } from '@/components/blocks/TextCardGrid/TextCardGrid';
import type { ContentBlock } from '@/content/schema';

const domainComponents = {
  PromptBox,
} as const;

// Traduz um bloco do conteudo para o componente que o apresenta.
export function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'textCardGrid':
      return <TextCardGrid items={block.items} />;
    case 'methodCards':
      return <MethodCards items={block.items} />;
    case 'comparisonTable':
      return (
        <ComparisonTable
          ariaLabel={block.ariaLabel}
          negativeLabel={block.negativeLabel}
          positiveLabel={block.positiveLabel}
          rows={block.rows}
        />
      );
    case 'channelCards':
      return <ChannelCards items={block.items} />;
    case 'component': {
      const Component = domainComponents[block.name];
      return <Component />;
    }
    default: {
      const unknownBlock: never = block;
      throw new Error(`Bloco de conteudo sem renderizador: ${JSON.stringify(unknownBlock)}`);
    }
  }
}

export function BlockList({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockRenderer key={`${block.type}-${index}`} block={block} />
      ))}
    </>
  );
}
