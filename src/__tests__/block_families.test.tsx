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
  'alert',
  'alertCard',
  'tipsCallout',
  'panelCallout',
  'linkBanner',
  'linkPanel',
  'phaseCards',
  'timelineCards',
  'periodTimeline',
  'numberedSteps',
  'numberedList',
  'stepCards',
  'dataTable',
  'comparisonTable',
  'comparisonMatrix',
  'matrixTable',
  'figure',
  'gallery',
  'docLinks',
  'referenceLinks',
  'card',
  'group',
  'showcase',
  'caseStudy',
  'actionCard',
  'strategyPanel',
  'challengePanel',
  'stepGuide',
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

  it('callout reune texto, itens, blocos internos e acoes com a primeira como principal', () => {
    renderBlocks([
      {
        type: 'callout',
        tone: 'warning',
        icon: 'cpu',
        title: 'Aviso',
        subtitle: 'Leia antes',
        text: 'Corpo do aviso',
        items: [{ label: 'Prazo:', text: 'ate sexta' }],
        actions: [
          { label: 'Abrir sistema', href: 'https://www.dac.unicamp.br', external: true },
          { label: 'Ver guia', href: '/academico' },
        ],
        blocks: [{ type: 'paragraph', text: 'Bloco interno' }],
      },
    ]);
    expect(screen.getByRole('heading', { level: 4, name: 'Aviso' })).toBeTruthy();
    expect(screen.getByText('Leia antes')).toBeTruthy();
    expect(screen.getByText('Corpo do aviso')).toBeTruthy();
    expect(screen.getByText('Prazo:')).toBeTruthy();
    expect(screen.getByText('Bloco interno')).toBeTruthy();
    const external = screen.getByRole('link', { name: /Abrir sistema/ });
    expect(external.getAttribute('target')).toBe('_blank');
    expect(external.getAttribute('rel')).toContain('noopener');
    const internal = screen.getByRole('link', { name: /Ver guia/ });
    expect(internal.getAttribute('href')).toBe('/academico');
    expect(internal.getAttribute('target')).toBeNull();
    expect(external.className).not.toBe(internal.className);
  });

  it('steps numera itens sem selo, usa o selo quando existe e le conjuntos de procedimentos', () => {
    const { container } = renderBlocks([
      { type: 'steps', items: [{ title: 'Primeira', text: 'a' }, { title: 'Segunda', text: 'b' }] },
      { type: 'steps', headingLevel: 'h3', items: [{ badge: '1o ano', title: 'Base', text: 'c' }] },
      { type: 'steps', source: { dataset: 'internshipProcedures', badgePrefix: 'Etapa' } },
    ]);
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
    expect(screen.getByText('1o ano')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Base' })).toBeTruthy();
    expect(container.textContent).toMatch(/Etapa 1/);
  });

  it('table monta cabecalho de linha, etiquetas, notas e linhas de conjuntos de dados', () => {
    const { container } = renderBlocks([
      {
        type: 'table',
        ariaLabel: 'Tabela de teste',
        columns: [{ label: 'Modalidade' }, { label: 'Estagio', tone: 'accent' }],
        rows: [{ header: 'PIBIC', cells: [{ pill: { label: 'Permitido', tone: 'success' }, note: 'Com anuencia' }] }],
      },
      { type: 'table', columns: [{ label: 'Criterio' }, { label: 'Mercado' }, { label: 'Pesquisa' }], source: { dataset: 'marketVsResearch' } },
    ]);
    expect(screen.getByRole('table', { name: 'Tabela de teste' })).toBeTruthy();
    expect(screen.getByRole('rowheader', { name: 'PIBIC' })).toBeTruthy();
    expect(screen.getByText('Permitido')).toBeTruthy();
    expect(screen.getByText('Com anuencia')).toBeTruthy();
    expect(container.querySelectorAll('table')[1].querySelectorAll('tbody tr').length).toBeGreaterThan(0);
  });

  it('media mostra uma figura unica com legenda e varias imagens em grade', () => {
    const image = { src: '/images/mapa-campus-ft.png', alt: 'Mapa', width: 10, height: 10 };
    const { container } = renderBlocks([
      { type: 'media', items: [{ image, caption: 'Legenda do mapa' }] },
      {
        type: 'media',
        items: [
          { image: { ...image, src: '/a.png', alt: 'A' }, tag: 'Estudo', title: 'Biblioteca', description: 'Acervo' },
          { image: { ...image, src: '/b.png', alt: 'B' }, title: 'Restaurante' },
        ],
      },
    ]);
    expect(container.querySelectorAll('figure')).toHaveLength(3);
    expect(screen.getByText('Legenda do mapa')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Biblioteca' })).toBeTruthy();
    expect(screen.getByAltText('B')).toBeTruthy();
  });

  it('links abre enderecos externos em nova janela e internos pelo roteador', () => {
    renderBlocks([
      {
        type: 'links',
        items: [
          { href: 'https://www.dac.unicamp.br', title: 'DAC', description: 'Sistema academico', meta: 'dac.unicamp.br' },
          { href: '/academico', title: 'Guia academico' },
        ],
      },
    ]);
    const external = screen.getByRole('link', { name: /DAC/ });
    expect(external.getAttribute('target')).toBe('_blank');
    expect(screen.getByText('dac.unicamp.br')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Guia academico/ }).getAttribute('target')).toBeNull();
  });

  it('panel agrupa blocos com cabecalho, etiquetas e acoes, e sem titulo nao mostra cabecalho', () => {
    const { container } = renderBlocks([
      {
        type: 'panel',
        id: 'caso',
        headingLevel: 'h2',
        icon: 'cpu',
        title: 'Estudo de caso',
        subtitle: 'Resumo',
        tags: [{ label: 'Edital 85', tone: 'warning' }],
        actions: [{ label: 'Abrir edital', href: 'https://www.unicamp.br', external: true }],
        blocks: [{ type: 'paragraph', text: 'Conteudo interno' }],
      },
      { type: 'panel', id: 'ancora', variant: 'plain', blocks: [{ type: 'paragraph', text: 'Sem moldura' }] },
    ]);
    expect(screen.getByRole('heading', { level: 2, name: 'Estudo de caso' })).toBeTruthy();
    expect(screen.getByText('Edital 85')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Abrir edital/ }).getAttribute('target')).toBe('_blank');
    expect(container.querySelector('#caso')?.textContent).toContain('Conteudo interno');
    const plain = container.querySelector('#ancora');
    expect(plain?.querySelector('h2, h3')).toBeNull();
    expect(plain?.textContent).toBe('Sem moldura');
  });
});
