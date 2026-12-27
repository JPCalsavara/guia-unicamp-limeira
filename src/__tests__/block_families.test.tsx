import React from 'react';
import fs from 'fs';
import path from 'path';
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
  'textCardGrid',
  'noteCards',
  'cloudCards',
  'methodCards',
  'channelCards',
  'actionCards',
  'directoryCards',
  'featureCards',
  'infoCards',
  'linkCards',
  'housingCards',
  'placeCards',
  'listCards',
  'ruleCards',
  'expandableCards',
  'highlightCards',
  'resourceCards',
  'documentCards',
  'fairCards',
  'videoCards',
  'roadmapCards',
  'creatorCards',
  'intakeCards',
  'skillCards',
  'presenceCards',
  'pitchPanels',
  'companySectors',
  'programCards',
  'scholarshipCards',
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

  it('cards mostra os campos opcionais de cada cartao e abre o detalhe expansivel', () => {
    const { container } = renderBlocks([
      {
        type: 'cards',
        headingLevel: 'h4',
        items: [
          {
            icon: 'cpu',
            tone: 'highlight',
            badge: { label: 'Novo', tone: 'accent' },
            title: 'Cartao completo',
            meta: 'R$ 900 por mes',
            text: ['Primeiro paragrafo', 'Segundo com **destaque**'],
            steps: [{ label: 'Passo:', text: 'faca isso' }],
            ordered: true,
            points: ['Ponto A'],
            tags: ['React'],
            detail: { label: 'Ver mais', text: 'Detalhe escondido' },
            actions: [{ label: 'Abrir', href: 'https://www.unicamp.br', external: true }],
          },
          { title: 'Cartao simples' },
        ],
      },
    ]);
    expect(screen.getByRole('heading', { level: 4, name: 'Cartao completo' })).toBeTruthy();
    expect(screen.getByText('Novo')).toBeTruthy();
    expect(screen.getByText('R$ 900 por mes')).toBeTruthy();
    expect(screen.getByText('destaque').tagName).toBe('STRONG');
    expect(container.querySelector('ol')?.textContent).toContain('faca isso');
    expect(screen.getByText('Ponto A')).toBeTruthy();
    expect(screen.getByText('React')).toBeTruthy();
    expect(container.querySelector('details summary')?.textContent).toBe('Ver mais');
    expect(screen.getByRole('link', { name: /Abrir/ }).getAttribute('target')).toBe('_blank');
    expect(container.querySelectorAll('article')).toHaveLength(2);
  });

  it('cards le programas e bolsas de src/data pelo source', () => {
    const { container } = renderBlocks([
      { type: 'cards', source: { dataset: 'postgraduatePrograms', labels: { researchLines: 'Linhas:', admission: 'Ingresso:' } } },
      { type: 'cards', source: { dataset: 'scholarshipTypes', labels: { prefix: 'Bolsa', duration: 'Duracao:', requirements: 'Criterios:' } } },
    ]);
    expect(container.querySelectorAll('article').length).toBeGreaterThan(2);
    expect(container.textContent).toContain('Linhas:');
    expect(container.textContent).toMatch(/Bolsa \S+/);
  });

  it('lista de blocos fica numa unica coluna com espacamento padrao', () => {
    const blocks: ContentBlock[] = [
      { type: 'paragraph', text: 'Primeiro' },
      { type: 'heading', title: 'Titulo' },
      { type: 'paragraph', text: 'Segundo' },
    ];
    const { container } = render(<BlockList blocks={blocks} />);
    const flow = container.firstElementChild as HTMLElement;
    expect(container.children).toHaveLength(1);
    expect(flow.className).toMatch(/flow/);
    expect(flow.children).toHaveLength(3);
  });

  it('conteudo nao define espacamento proprio: o ritmo vertical vem do layout', () => {
    const contentDir = path.resolve(process.cwd(), 'src/content');
    const list = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return list(full);
        return entry.name.endsWith('.json') ? [full] : [];
      });
    const withSpacing = list(contentDir).filter((file) => /"spacing"\s*:/.test(fs.readFileSync(file, 'utf8')));
    expect(withSpacing).toEqual([]);
  });
});
