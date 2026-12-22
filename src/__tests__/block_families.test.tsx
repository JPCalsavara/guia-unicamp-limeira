import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { validateGuidePage } from '../content';
import { BlockList } from '../components/blocks/BlockRenderer/BlockRenderer';
import type { ContentBlock } from '../content/schema';

// Tipos substituidos pelas familias de blocos da issue 86. Um documento que
// ainda use algum deles precisa falhar na validacao.
const LEGACY_TYPES = [
  'leadParagraph',
  'leadText',
  'sectionHeading',
  'subsectionHeader',
  'subheading',
  'sectionLead',
  'minorHeading',
];

const basePage = {
  slug: 'teste',
  header: { badge: { icon: 'cpu', label: 'x' }, title: 't', description: 'd' },
  sidebarTitle: 's',
};

function pageWith(blocks: unknown[]) {
  return { ...basePage, sections: [{ id: 'a', frame: 'none', blocks }] };
}

function renderBlocks(blocks: ContentBlock[]) {
  return render(<BlockList blocks={blocks} />);
}

describe('Familias de blocos', () => {
  it.each(LEGACY_TYPES)('rejeita o tipo substituido %s', (type) => {
    expect(() => validateGuidePage(pageWith([{ type }]))).toThrow(/Bloco desconhecido/);
  });

  it('paragraph renderiza o texto corrido e a variante lead com destaque', () => {
    const { container } = renderBlocks([
      { type: 'paragraph', text: 'Texto com **destaque**' },
      { type: 'paragraph', variant: 'lead', text: 'Abertura da secao' },
    ]);
    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0].className).not.toBe(paragraphs[1].className);
    expect(screen.getByText('destaque').tagName).toBe('STRONG');
    expect(screen.getByText('Abertura da secao')).toBeTruthy();
  });

  it('heading usa o nivel para escolher a tag e exibe subtitulo opcional', () => {
    renderBlocks([
      { type: 'heading', level: 2, icon: 'cpu', title: 'Abertura', subtitle: 'Resumo da secao' },
      { type: 'heading', id: 'ancora', title: 'Padrao' },
      { type: 'heading', level: 4, title: 'Menor' },
    ]);
    expect(screen.getByRole('heading', { level: 2, name: 'Abertura' })).toBeTruthy();
    expect(screen.getByText('Resumo da secao')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Padrao' }).closest('#ancora')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 4, name: 'Menor' })).toBeTruthy();
  });
});
