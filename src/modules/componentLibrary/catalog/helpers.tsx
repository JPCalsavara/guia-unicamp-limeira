import React from 'react';
import type { ContentBlock } from '@/content/schema';
import { BlockRenderer } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { findRealBlock } from '../realContent';
import type { ExampleDoc } from '../types';

// Exemplo com um bloco real do portal. Some quando o conteudo deixa de usar
// o tipo, em vez de quebrar a biblioteca.
export function realBlockExample<K extends ContentBlock['type']>(
  type: K,
  predicate?: (block: Extract<ContentBlock, { type: K }>) => boolean
): ExampleDoc[] {
  const real = findRealBlock(type, predicate);
  if (!real) return [];
  const where = real.sectionTitle ? `seção ${real.sectionTitle}` : `seção ${real.sectionId}`;
  return [
    {
      title: 'Uso real no portal',
      description: `Bloco lido de /${real.slug}, ${where}. Muda junto com o conteúdo da página.`,
      render: () => <BlockRenderer block={real.block} />,
      json: () => real.block,
    },
  ];
}

// Opcoes de icone mais comuns nos controles dos exemplos.
export const ICON_OPTIONS = [
  'lightbulb',
  'alert-triangle',
  'alert-circle',
  'help-circle',
  'graduation-cap',
  'calendar',
  'briefcase',
  'book-open',
  'map-pin',
  'sparkles',
] as const;

// Funcao vazia para eventos dos exemplos estaticos.
export function noop() {}
