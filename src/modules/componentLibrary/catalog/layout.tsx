import React from 'react';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { ContentSection, SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { CoursePageView } from '@/components/layout/CoursePageView/CoursePageView';
import { CoursesIndex } from '@/components/layout/CoursesIndex/CoursesIndex';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { JourneyGuidePage } from '@/components/layout/JourneyGuidePage/JourneyGuidePage';
import { PageHeader } from '@/components/layout/PageHeader/PageHeader';
import type { IconKey } from '@/content/icons';
import type { GuidePageContent, PageHeaderContent } from '@/content/schema';
import { compact, toJsx } from '../serialize';
import type { ComponentDoc } from '../types';
import { ICON_OPTIONS } from './helpers';

const HEADER: PageHeaderContent = {
  badge: { icon: 'graduation-cap', label: 'Vida Acadêmica' },
  title: 'Guia Acadêmico',
  description: 'Regras, prazos e caminhos do curso explicados de forma direta.',
};

const SAMPLE_PAGE: GuidePageContent = {
  slug: 'exemplo',
  header: { badge: { icon: 'book-open', label: 'Exemplo' }, title: 'Página de exemplo', description: 'Montada a partir de um documento de conteúdo.' },
  sidebarTitle: 'Nesta página',
  journey: {
    highlightPrefix: 'Prioridade para',
    secondaryTitle: 'Outros tópicos',
    secondarySubtitle: 'Seções de outras etapas da jornada',
  },
  sections: [
    {
      id: 'exemplo-matricula',
      frame: 'card',
      icon: 'clipboard-check',
      title: 'Matrícula',
      subtitle: 'Primeiros passos no semestre',
      stage: { key: 'calouro', label: 'Calouros' },
      blocks: [{ type: 'paragraph', text: 'Seção destacada quando a etapa Calouro está selecionada.' }],
    },
    {
      id: 'exemplo-estagio',
      frame: 'card',
      icon: 'briefcase',
      title: 'Estágio',
      subtitle: 'Do termo ao relatório',
      stage: { key: 'meio', label: 'Meio do curso' },
      blocks: [{ type: 'paragraph', text: 'Seção destacada na etapa Meio do curso.' }],
    },
    {
      id: 'exemplo-formatura',
      frame: 'card',
      icon: 'award',
      title: 'Formatura',
      subtitle: 'Integralização e colação',
      stage: { key: 'formando', label: 'Formandos' },
      blocks: [{ type: 'paragraph', text: 'Seção destacada na etapa Formando.' }],
    },
  ],
};

const SAMPLE_TOPICS = SAMPLE_PAGE.sections.map((section) => ({ id: section.id, title: section.title as string }));

const contentSection: ComponentDoc = {
  id: 'content-section',
  name: 'ContentSection e SectionCard',
  category: 'layout',
  sources: ['src/components/layout/ContentSection/ContentSection.tsx', 'src/components/layout/ContentSection/TopicActionContext.ts'],
  summary:
    'Seção de conteúdo das páginas de guia, com três molduras: card envolve em cartão, intro mostra o título sem cartão e none renderiza só os filhos. Com track, mede leitura e interações na telemetria. SectionCard é o cartão com cabeçalho, reutilizável em seções sem moldura.',
  whenToUse: ['Cada item de sections em um documento de página vira uma ContentSection.', 'Use SectionCard para cartões aninhados com o mesmo cabeçalho.'],
  props: [
    { name: 'id', type: 'string', required: true, description: 'Âncora da seção, usada pelo sumário lateral.' },
    { name: 'frame', type: "'card' | 'intro' | 'none'", required: true, description: 'Moldura da seção.' },
    { name: 'title', type: 'string', description: 'Título h2.' },
    { name: 'subtitle', type: 'string', description: 'Linha de apoio.' },
    { name: 'icon', type: 'IconKey', description: 'Ícone do cabeçalho.' },
    { name: 'iconSize', type: 'number', description: 'Tamanho do ícone. Padrão 22 no cartão e 24 na intro.' },
    { name: 'before', type: 'ReactNode', description: 'Elemento antes do cartão, como o selo de etapa.' },
    { name: 'track', type: '{ topicId, topicTitle }', description: 'Ativa a telemetria de tópicos e o contexto useTopicAction.' },
    { name: 'className', type: 'string', description: 'Classe que ajusta os tokens --section-*.' },
    { name: 'style', type: 'CSSProperties', description: 'Estilo em linha.' },
    { name: 'children', type: 'ReactNode', required: true, description: 'Conteúdo, normalmente um BlockList.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { frame: 'card', icon: 'map-pin', title: 'Transporte entre os campi', subtitle: 'Como chegar à FT e à FCA' },
      controls: [
        { kind: 'select', name: 'frame', label: 'Moldura', options: ['card', 'intro', 'none'] },
        { kind: 'select', name: 'icon', label: 'Ícone', options: ['', ...ICON_OPTIONS] },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'subtitle', label: 'Subtítulo' },
      ],
      render: (v) => (
        <ContentSection
          id="exemplo-secao"
          frame={v.frame as 'card' | 'intro' | 'none'}
          icon={(v.icon || undefined) as IconKey | undefined}
          title={(v.title as string) || undefined}
          subtitle={(v.subtitle as string) || undefined}
        >
          <BlockList blocks={[{ type: 'paragraph', text: 'Os blocos da seção ficam aqui.' }]} />
        </ContentSection>
      ),
      jsx: (v) =>
        toJsx(
          'ContentSection',
          compact({ id: 'exemplo-secao', frame: v.frame, icon: v.icon, title: v.title, subtitle: v.subtitle }),
          '<BlockList blocks={secao.blocks} />'
        ),
      json: (v) => ({
        ...compact({ id: 'exemplo-secao', frame: v.frame, icon: v.icon, title: v.title, subtitle: v.subtitle }),
        blocks: [{ type: 'paragraph', text: 'Os blocos da seção ficam aqui.' }],
      }),
    },
    {
      title: 'SectionCard isolado',
      render: () => (
        <SectionCard icon="lightbulb" title="Cartão aninhado" subtitle="Mesmo cabeçalho da seção">
          <Paragraph text="Útil dentro de seções com moldura none." />
        </SectionCard>
      ),
      jsx: () => toJsx('SectionCard', { icon: 'lightbulb', title: 'Cartão aninhado', subtitle: 'Mesmo cabeçalho da seção' }, '<Paragraph text="Útil dentro de seções com moldura none." />'),
    },
  ],
  notes: ['Dentro de uma seção rastreada, blocos chamam useTopicAction para registrar ações, como faz CopyTemplate com trackAction.'],
};

const pageHeader: ComponentDoc = {
  id: 'page-header',
  name: 'PageHeader',
  category: 'layout',
  sources: ['src/components/layout/PageHeader/PageHeader.tsx'],
  summary: 'Cabeçalho das páginas de guia, com selo, título h1 e descrição, animado na entrada. Cor do selo e espaçamento vêm dos tokens --page-header-*.',
  whenToUse: ['Topo de toda página de guia. GuidePage já o inclui.'],
  props: [{ name: 'content', type: 'PageHeaderContent', required: true, description: 'badge com icon e label, title e description.' }],
  examples: [
    {
      title: 'Playground',
      values: { icon: 'graduation-cap', label: HEADER.badge.label, title: HEADER.title, description: HEADER.description },
      controls: [
        { kind: 'select', name: 'icon', label: 'Ícone do selo', options: ICON_OPTIONS },
        { kind: 'text', name: 'label', label: 'Selo' },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'description', label: 'Descrição', multiline: true },
      ],
      render: (v) => (
        <PageHeader
          content={{ badge: { icon: v.icon as IconKey, label: v.label as string }, title: v.title as string, description: v.description as string }}
        />
      ),
      jsx: (v) => toJsx('PageHeader', { content: { badge: { icon: v.icon, label: v.label }, title: v.title, description: v.description } }),
      json: (v) => ({ header: { badge: { icon: v.icon, label: v.label }, title: v.title, description: v.description } }),
    },
  ],
  accessibility: ['É o único h1 da página. Não adicione outro h1 nas seções.'],
};

const guidePage: ComponentDoc = {
  id: 'guide-page',
  name: 'GuidePage',
  category: 'layout',
  sources: ['src/components/layout/GuidePage/GuidePage.tsx'],
  summary: 'Esqueleto das páginas de guia: cabeçalho, sumário lateral e área principal de seções, com espaços antes e depois do conteúdo.',
  whenToUse: ['Criar uma página de guia sem filtro de jornada. Para filtro por etapa, use JourneyGuidePage.'],
  usedIn: ['/calouros', '/campus', '/estudos-ia'],
  props: [
    { name: 'header', type: 'PageHeaderContent', required: true, description: 'Conteúdo do PageHeader.' },
    { name: 'topics', type: 'TopicItem[]', required: true, description: 'Itens do sumário lateral, com subtópicos opcionais.' },
    { name: 'sidebarTitle', type: 'string', description: 'Título do sumário.' },
    { name: 'beforeContent', type: 'ReactNode', description: 'Acima das seções, como filtros.' },
    { name: 'afterContent', type: 'ReactNode', description: 'Depois das seções.' },
    { name: 'className', type: 'string', description: 'Classe que ajusta os tokens --guide-* e --section-*.' },
    { name: 'children', type: 'ReactNode', required: true, description: 'Seções da página.' },
  ],
  examples: [
    {
      title: 'Página mínima',
      wide: true,
      render: () => (
        <GuidePage header={SAMPLE_PAGE.header} sidebarTitle="Nesta página" topics={SAMPLE_TOPICS}>
          {SAMPLE_PAGE.sections.map((section) => (
            <ContentSection key={section.id} id={section.id} frame={section.frame} icon={section.icon} title={section.title} subtitle={section.subtitle}>
              <BlockList blocks={section.blocks} />
            </ContentSection>
          ))}
        </GuidePage>
      ),
      jsx: () =>
        toJsx(
          'GuidePage',
          { header: SAMPLE_PAGE.header, sidebarTitle: 'Nesta página', topics: SAMPLE_TOPICS },
          '{page.sections.map((section) => (\n  <ContentSection key={section.id} {...section}>\n    <BlockList blocks={section.blocks} />\n  </ContentSection>\n))}'
        ),
    },
  ],
};

const journeyGuidePage: ComponentDoc = {
  id: 'journey-guide-page',
  name: 'JourneyGuidePage',
  category: 'layout',
  sources: ['src/components/layout/JourneyGuidePage/JourneyGuidePage.tsx'],
  summary:
    'Página de guia organizada pela etapa da jornada. A etapa escolhida destaca e prioriza as seções marcadas com stage; as demais ficam recolhidas ao final atrás do SecondarySectionsToggle.',
  whenToUse: ['Páginas com conteúdo para calouros, meio de curso e formandos, como /academico e /carreira.'],
  usedIn: ['/academico', '/carreira'],
  props: [
    { name: 'content', type: 'GuidePageContent', required: true, description: 'Documento da página, com journey e stage nas seções.' },
    { name: 'topics', type: 'TopicItem[]', required: true, description: 'Sumário lateral.' },
    { name: 'pageContext', type: "'academico' | 'carreira'", required: true, description: 'Escolhe os textos do filtro e do cabeçalho de etapa.' },
    { name: 'className', type: 'string', description: 'Classe que ajusta os tokens --guide-*, --section-* e --journey-*.' },
  ],
  examples: [
    {
      title: 'Com três etapas',
      description: 'Escolha uma etapa no filtro. A etapa fica salva nas suas preferências, como no portal.',
      wide: true,
      render: () => <JourneyGuidePage content={SAMPLE_PAGE} topics={SAMPLE_TOPICS} pageContext="academico" />,
      jsx: () => '<JourneyGuidePage content={page} topics={topics} pageContext="academico" />',
      json: () => ({ journey: SAMPLE_PAGE.journey, sections: [SAMPLE_PAGE.sections[0]] }),
    },
  ],
};

const coursePageView: ComponentDoc = {
  id: 'course-page-view',
  name: 'CoursePageView',
  category: 'layout',
  sources: ['src/components/layout/CoursePageView/CoursePageView.tsx'],
  summary: 'Página de um curso em /cursos/[slug]. O sumário lateral é gerado a partir das seções com título.',
  whenToUse: ['Renderizar um GuidePageContent de curso vindo de getCoursePage.'],
  usedIn: ['/cursos/[slug]'],
  props: [{ name: 'content', type: 'GuidePageContent', required: true, description: 'Documento do curso.' }],
  examples: [
    {
      title: 'Documento de exemplo',
      wide: true,
      render: () => <CoursePageView content={SAMPLE_PAGE} />,
      jsx: () => `const content = getCoursePage('bsi');\n\n<CoursePageView content={content} />`,
    },
  ],
};

const coursesIndex: ComponentDoc = {
  id: 'courses-index',
  name: 'CoursesIndex',
  category: 'layout',
  sources: ['src/components/layout/CoursesIndex/CoursesIndex.tsx'],
  summary: 'Índice das páginas de curso agrupadas por campus, com o curso salvo nas preferências em destaque. Lê o próprio conteúdo de getCoursesIndex.',
  whenToUse: ['Somente na rota /cursos.'],
  usedIn: ['/cursos'],
  props: [],
  examples: [{ title: 'Ao vivo', wide: true, render: () => <CoursesIndex />, jsx: () => '<CoursesIndex />' }],
};

export const layoutDocs: ComponentDoc[] = [guidePage, journeyGuidePage, coursePageView, coursesIndex, pageHeader, contentSection];
