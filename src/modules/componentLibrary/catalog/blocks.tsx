import React from 'react';
import { ActionButton, ActionRow, type ActionButtonVariant } from '@/components/blocks/ActionButton/ActionButton';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { Callout } from '@/components/blocks/Callout/Callout';
import { Card, Cards } from '@/components/blocks/Cards/Cards';
import { CopyTemplate } from '@/components/blocks/CopyTemplate/CopyTemplate';
import { Flow, type FlowGap } from '@/components/blocks/Flow/Flow';
import { Grid, type GridColumns } from '@/components/blocks/Grid/Grid';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Links } from '@/components/blocks/Links/Links';
import { Media } from '@/components/blocks/Media/Media';
import { Panel } from '@/components/blocks/Panel/Panel';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { PromptAutomation } from '@/components/blocks/PromptAutomation/PromptAutomation';
import { Steps } from '@/components/blocks/Steps/Steps';
import { Table } from '@/components/blocks/Table/Table';
import { renderEmphasis } from '@/components/blocks/renderEmphasis';
import type { IconKey } from '@/content/icons';
import type {
  CalloutBlock,
  CardItem,
  CardTone,
  ContentBlock,
  HeadingBlock,
  PanelBlock,
  TableColumn,
  TableRow,
} from '@/content/schema';
import { compact, toJsx } from '../serialize';
import type { ComponentDoc } from '../types';
import { ICON_OPTIONS, realBlockExample } from './helpers';

const DAC = 'https://www.dac.unicamp.br';

function SampleBox({ label }: { label: string }) {
  return (
    <div
      style={{
        padding: 'var(--space-md)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-brand-soft)',
        border: '1px dashed var(--color-brand-border)',
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--font-size-md)',
        textAlign: 'center',
      }}
    >
      {label}
    </div>
  );
}

// Callout ------------------------------------------------------------------

function calloutProps(v: Record<string, unknown>): Omit<CalloutBlock, 'type' | 'blocks'> {
  return compact({
    tone: v.tone as CalloutBlock['tone'],
    icon: (v.icon || undefined) as IconKey | undefined,
    title: v.title as string,
    subtitle: v.subtitle as string,
    text: v.text as string,
    items: v.items
      ? [
          { label: 'Prazo:', text: 'confira sempre o calendário oficial da DAC.' },
          { label: 'Onde:', text: 'pelo sistema acadêmico, com login institucional.' },
        ]
      : undefined,
    actions: v.actions
      ? [
          { label: 'Abrir site da DAC', href: DAC, external: true },
          { label: 'Ver guia acadêmico', href: '/academico' },
        ]
      : undefined,
  }) as Omit<CalloutBlock, 'type' | 'blocks'>;
}

const callout: ComponentDoc = {
  id: 'callout',
  name: 'Callout',
  category: 'blocos',
  sources: ['src/components/blocks/Callout/Callout.tsx'],
  blockType: 'callout',
  summary:
    'Destaque de uma seção: aviso, dica, orientação ou encaminhamento. O tom define a cor; texto, itens rotulados, blocos internos, ações e compartilhamento são opcionais.',
  whenToUse: [
    'Chamar atenção para um prazo, regra ou risco com o tom warning ou danger.',
    'Dar uma dica prática com o tom tip.',
    'Encaminhar o leitor para outra página ou fonte oficial com o tom neutral e ações.',
  ],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Título do destaque, renderizado como h4.' },
    { name: 'tone', type: "'neutral' | 'brand' | 'accent' | 'tip' | 'warning' | 'danger'", default: "'neutral'", description: 'Cor e intenção do destaque.' },
    { name: 'icon', type: 'IconKey', description: 'Chave de ícone do registro em src/content/icons.ts.' },
    { name: 'subtitle', type: 'string', description: 'Linha de apoio abaixo do título.' },
    { name: 'text', type: 'string', description: 'Parágrafo. Aceita destaque com **texto**.' },
    { name: 'items', type: 'LabeledText[]', description: 'Lista de itens com rótulo em negrito e texto.' },
    { name: 'actions', type: 'LinkAction[]', description: 'Botões ao final. A primeira ação é a principal.' },
    { name: 'share', type: 'ShareContent', description: 'Mostra os botões de compartilhar no WhatsApp e copiar link.' },
    { name: 'track', type: '{ topicId, topicTitle }', description: 'Registra leitura e interações na telemetria de tópicos.' },
    { name: 'children', type: 'ReactNode', description: 'Blocos internos. No JSON, use a chave blocks.' },
    { name: 'id', type: 'string', description: 'Âncora do destaque.' },
  ],
  examples: [
    {
      title: 'Playground',
      description: 'Altere os controles para ver cada tom e combinação de conteúdo.',
      values: {
        tone: 'tip',
        icon: 'lightbulb',
        title: 'Antes de trancar uma disciplina',
        subtitle: '',
        text: 'Converse com a coordenação e confira o **impacto no seu CR** antes de pedir o trancamento.',
        items: true,
        actions: true,
      },
      controls: [
        { kind: 'select', name: 'tone', label: 'Tom', options: ['neutral', 'brand', 'accent', 'tip', 'warning', 'danger'] },
        { kind: 'select', name: 'icon', label: 'Ícone', options: ['', ...ICON_OPTIONS] },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'subtitle', label: 'Subtítulo' },
        { kind: 'text', name: 'text', label: 'Texto', multiline: true },
        { kind: 'boolean', name: 'items', label: 'Itens rotulados' },
        { kind: 'boolean', name: 'actions', label: 'Ações' },
      ],
      render: (v) => <Callout {...calloutProps(v)} />,
      jsx: (v) => toJsx('Callout', calloutProps(v) as Record<string, unknown>),
      json: (v) => ({ type: 'callout', ...calloutProps(v) }),
    },
    {
      title: 'Todos os tons',
      render: () => (
        <Flow gap="md">
          {(['neutral', 'brand', 'accent', 'tip', 'warning', 'danger'] as const).map((tone) => (
            <Callout key={tone} tone={tone} icon="alert-circle" title={`Tom ${tone}`} text="Texto de apoio do destaque." />
          ))}
        </Flow>
      ),
      jsx: () => `<Callout tone="warning" icon="alert-circle" title="Tom warning" text="Texto de apoio do destaque." />`,
    },
    {
      title: 'Com blocos internos',
      description: 'Qualquer bloco pode entrar dentro do destaque. No JSON, use a chave blocks.',
      render: () => (
        <Callout tone="brand" icon="graduation-cap" title="Primeira matrícula">
          <BlockList
            blocks={[
              { type: 'paragraph', text: 'Siga as etapas na ordem abaixo.' },
              {
                type: 'steps',
                items: [
                  { title: 'Documentos', text: 'Separe os documentos pedidos no edital.' },
                  { title: 'Envio', text: 'Envie tudo pelo sistema da DAC.' },
                  { title: 'Confirmação', text: 'Acompanhe o resultado no e-mail institucional.' },
                ],
              },
            ]}
          />
        </Callout>
      ),
      json: () => ({
        type: 'callout',
        tone: 'brand',
        icon: 'graduation-cap',
        title: 'Primeira matrícula',
        blocks: [
          { type: 'paragraph', text: 'Siga as etapas na ordem abaixo.' },
          { type: 'steps', items: [{ title: 'Documentos', text: 'Separe os documentos pedidos no edital.' }] },
        ],
      }),
    },
    ...realBlockExample('callout', (block) => Boolean(block.actions)),
  ],
  accessibility: [
    'O ícone é decorativo e recebe aria-hidden.',
    'A cor nunca é o único sinal: o título deve dizer do que se trata o destaque.',
  ],
};

// Cards ---------------------------------------------------------------------

const SAMPLE_CARDS: CardItem[] = [
  { icon: 'book-open', title: 'Biblioteca', text: 'Acervo, salas de estudo em grupo e empréstimo pelo sistema da Unicamp.' },
  { icon: 'utensils', title: 'Restaurante universitário', text: 'Refeições subsidiadas para estudantes com cartão ativo.' },
  { icon: 'bus', title: 'Transporte', text: 'Linhas que ligam os campi de Limeira e o centro da cidade.' },
  { icon: 'wifi', title: 'Rede eduroam', text: 'Wi-Fi acadêmico com o login institucional.' },
  { icon: 'printer', title: 'Impressão', text: 'Pontos de impressão com cota para estudantes.' },
  { icon: 'users', title: 'Entidades', text: 'Centros acadêmicos, ligas e empresas juniores.' },
];

function cardsProps(v: Record<string, unknown>) {
  const count = Number(v.count ?? 3);
  const tone = (v.tone || undefined) as CardTone | undefined;
  return compact({
    columns: v.columns === 'auto' ? undefined : (Number(v.columns) as 1 | 2 | 3),
    headingLevel: v.headingLevel as 'h3' | 'h4',
    items: SAMPLE_CARDS.slice(0, count).map((item) => compact({ ...item, tone }) as CardItem),
  });
}

const RICH_CARD: CardItem = {
  icon: 'briefcase',
  tone: 'brand',
  badge: { label: 'Obrigatório', tone: 'warning' },
  title: 'Estágio supervisionado',
  meta: 'A partir do 3º ano',
  text: 'O estágio conta créditos e exige **termo de compromisso** assinado antes do início.',
  steps: [
    { label: '1.', text: 'Encontre a vaga e confirme a área com a coordenação.' },
    { label: '2.', text: 'Assine o termo pelo sistema da DAC.' },
  ],
  points: ['Carga horária máxima definida em lei', 'Relatório ao final do período'],
  tags: ['Carreira', 'Créditos'],
  detail: { label: 'Ver detalhes', text: 'Estágios não obrigatórios também precisam de termo assinado.' },
  actions: [{ label: 'Site da DAC', href: DAC, external: true, icon: 'external-link' }],
};

const cards: ComponentDoc = {
  id: 'cards',
  name: 'Cards e Card',
  category: 'blocos',
  sources: ['src/components/blocks/Cards/Cards.tsx'],
  blockType: 'cards',
  summary:
    'Grade de cartões com itens do conteúdo ou de um conjunto de src/data. Sem columns, a grade escolhe uma, duas ou três colunas conforme a quantidade de itens. Card é exportado para uso isolado.',
  whenToUse: [
    'Apresentar opções paralelas de mesmo peso, como serviços, programas ou bolsas.',
    'Listar itens que o leitor compara lado a lado.',
    'Para sequências com ordem, prefira Steps; para links simples, prefira Links.',
  ],
  props: [
    { name: 'items', type: 'CardItem[]', description: 'Cartões do conteúdo. Só title é obrigatório em cada item.' },
    { name: 'source', type: 'CardDataset', description: "Conjunto de src/data: 'postgraduatePrograms' ou 'scholarshipTypes', com os rótulos exibidos." },
    { name: 'columns', type: '1 | 2 | 3', description: 'Força a quantidade de colunas no desktop. No celular é sempre uma.' },
    { name: 'headingLevel', type: "'h3' | 'h4'", default: "'h3'", description: 'Nível do título de cada cartão.' },
    { name: 'id', type: 'string', description: 'Âncora da grade.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { count: 3, columns: 'auto', tone: '', headingLevel: 'h3' },
      controls: [
        { kind: 'number', name: 'count', label: 'Quantidade', min: 1, max: 6 },
        { kind: 'select', name: 'columns', label: 'Colunas', options: ['auto', 1, 2, 3] },
        { kind: 'select', name: 'tone', label: 'Tom', options: ['', 'brand', 'accent', 'highlight', 'warning', 'danger'] },
        { kind: 'select', name: 'headingLevel', label: 'Nível do título', options: ['h3', 'h4'] },
      ],
      render: (v) => <Cards {...cardsProps(v)} />,
      jsx: (v) => toJsx('Cards', cardsProps(v)),
      json: (v) => ({ type: 'cards', ...cardsProps(v) }),
    },
    {
      title: 'Cartão com todos os campos',
      description: 'Ordem de exibição: selo, título, metadado, texto, lista rotulada, pontos, etiquetas, detalhe expansível e ações.',
      render: () => (
        <div style={{ maxWidth: 420 }}>
          <Card item={RICH_CARD} />
        </div>
      ),
      jsx: () => toJsx('Card', { item: RICH_CARD }),
      json: () => ({ type: 'cards', columns: 1, items: [RICH_CARD] }),
    },
    ...realBlockExample('cards', (block) => Boolean(block.source)),
  ],
  accessibility: ['Cada cartão é um article com título real, o que ajuda a navegação por cabeçalhos.'],
};

// Panel ---------------------------------------------------------------------

function panelProps(v: Record<string, unknown>): Omit<PanelBlock, 'type' | 'blocks'> {
  return compact({
    variant: v.variant as PanelBlock['variant'],
    headingLevel: v.headingLevel as 'h2' | 'h3',
    icon: (v.icon || undefined) as IconKey | undefined,
    title: v.title as string,
    subtitle: v.subtitle as string,
    tags: v.tags
      ? [
          { label: 'Calouros', tone: 'brand' as const },
          { label: 'Gratuito', tone: 'accent' as const },
        ]
      : undefined,
    actions: v.actions ? [{ label: 'Saiba mais', href: '/campus', icon: 'map-pin' as IconKey }] : undefined,
  }) as Omit<PanelBlock, 'type' | 'blocks'>;
}

const panel: ComponentDoc = {
  id: 'panel',
  name: 'Panel',
  category: 'blocos',
  sources: ['src/components/blocks/Panel/Panel.tsx'],
  blockType: 'panel',
  summary:
    'Agrupa blocos sob uma âncora. card envolve em caixa, divided abre com uma divisória e plain não desenha moldura. O cabeçalho aparece quando há título.',
  whenToUse: [
    'Dividir uma seção longa em subtópicos navegáveis por âncora.',
    'Juntar um título com etiquetas e ações a um conjunto de blocos.',
  ],
  props: [
    { name: 'children', type: 'ReactNode', required: true, description: 'Conteúdo do painel. No JSON, use a chave blocks.' },
    { name: 'variant', type: "'card' | 'divided' | 'plain'", default: "'card'", description: 'Moldura do painel.' },
    { name: 'headingLevel', type: "'h2' | 'h3'", default: "'h3'", description: 'Nível do título.' },
    { name: 'title', type: 'string', description: 'Sem título, o cabeçalho não é exibido.' },
    { name: 'subtitle', type: 'string', description: 'Linha de apoio.' },
    { name: 'icon', type: 'IconKey', description: 'Ícone ao lado do título.' },
    { name: 'tags', type: "{ label, tone: 'brand' | 'accent' | 'warning' }[]", description: 'Etiquetas abaixo do título.' },
    { name: 'actions', type: 'ButtonAction[]', description: 'A primeira é primária, as demais secundárias.' },
    { name: 'id', type: 'string', description: 'Âncora do painel.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { variant: 'card', headingLevel: 'h3', icon: 'map-pin', title: 'Moradia em Limeira', subtitle: 'Bairros próximos aos campi', tags: true, actions: true },
      controls: [
        { kind: 'select', name: 'variant', label: 'Variante', options: ['card', 'divided', 'plain'] },
        { kind: 'select', name: 'headingLevel', label: 'Nível do título', options: ['h2', 'h3'] },
        { kind: 'select', name: 'icon', label: 'Ícone', options: ['', ...ICON_OPTIONS] },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'subtitle', label: 'Subtítulo' },
        { kind: 'boolean', name: 'tags', label: 'Etiquetas' },
        { kind: 'boolean', name: 'actions', label: 'Ações' },
      ],
      render: (v) => (
        <Panel {...panelProps(v)}>
          <Paragraph text="Conteúdo do painel: qualquer lista de blocos." />
        </Panel>
      ),
      jsx: (v) => toJsx('Panel', panelProps(v) as Record<string, unknown>, '<Paragraph text="Conteúdo do painel: qualquer lista de blocos." />'),
      json: (v) => ({ type: 'panel', ...panelProps(v), blocks: [{ type: 'paragraph', text: 'Conteúdo do painel: qualquer lista de blocos.' }] }),
    },
    ...realBlockExample('panel', (block) => Boolean(block.title && block.icon)),
  ],
};

// Heading -------------------------------------------------------------------

function headingProps(v: Record<string, unknown>): Omit<HeadingBlock, 'type'> {
  return compact({
    level: Number(v.level) as 2 | 3 | 4,
    icon: (v.icon || undefined) as IconKey | undefined,
    title: v.title as string,
    subtitle: v.subtitle as string,
    divider: v.divider as boolean,
  }) as Omit<HeadingBlock, 'type'>;
}

const heading: ComponentDoc = {
  id: 'heading',
  name: 'Heading',
  category: 'blocos',
  sources: ['src/components/blocks/Heading/Heading.tsx'],
  blockType: 'heading',
  summary: 'Título interno de uma seção. O nível define a tag e o tamanho; ícone, subtítulo e divisória são opcionais.',
  whenToUse: [
    'Nível 2 abre uma seção sem cartão.',
    'Nível 3, o padrão, separa partes de uma seção.',
    'Nível 4 marca um subtópico menor.',
  ],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Texto do título.' },
    { name: 'level', type: '2 | 3 | 4', default: '3', description: 'Tag h2, h3 ou h4 e tamanho correspondente.' },
    { name: 'icon', type: 'IconKey', description: 'Ícone antes do título.' },
    { name: 'subtitle', type: 'string', description: 'Linha de apoio.' },
    { name: 'divider', type: 'boolean', description: 'Separa o título com uma borda.' },
    { name: 'id', type: 'string', description: 'Âncora do título.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { level: 3, icon: 'calendar', title: 'Calendário do semestre', subtitle: 'Datas que valem para todos os cursos', divider: false },
      controls: [
        { kind: 'select', name: 'level', label: 'Nível', options: [2, 3, 4] },
        { kind: 'select', name: 'icon', label: 'Ícone', options: ['', ...ICON_OPTIONS] },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'subtitle', label: 'Subtítulo' },
        { kind: 'boolean', name: 'divider', label: 'Divisória' },
      ],
      render: (v) => <Heading {...headingProps(v)} />,
      jsx: (v) => toJsx('Heading', headingProps(v) as Record<string, unknown>),
      json: (v) => ({ type: 'heading', ...headingProps(v) }),
    },
    {
      title: 'Hierarquia completa',
      render: () => (
        <Flow gap="md">
          <Heading level={2} title="Nível 2" subtitle="Abre uma seção sem cartão" />
          <Heading level={3} title="Nível 3" subtitle="Padrão dentro de seções" divider />
          <Heading level={4} title="Nível 4" subtitle="Subtópico menor" />
        </Flow>
      ),
      jsx: () => [
        '<Heading level={2} title="Nível 2" subtitle="Abre uma seção sem cartão" />',
        '<Heading level={3} title="Nível 3" subtitle="Padrão dentro de seções" divider />',
        '<Heading level={4} title="Nível 4" subtitle="Subtópico menor" />',
      ].join('\n'),
    },
  ],
  accessibility: ['Respeite a ordem dos níveis: não pule de h2 para h4 dentro de uma mesma seção.'],
};

// Paragraph -----------------------------------------------------------------

const paragraph: ComponentDoc = {
  id: 'paragraph',
  name: 'Paragraph',
  category: 'blocos',
  sources: ['src/components/blocks/Paragraph/Paragraph.tsx', 'src/components/blocks/renderEmphasis.tsx'],
  blockType: 'paragraph',
  summary:
    'Parágrafo corrido de uma seção. Aceita destaque com **texto**, convertido em negrito por renderEmphasis. A variante lead abre a seção com tipografia maior.',
  whenToUse: ['Texto explicativo entre outros blocos.', 'A variante lead no primeiro parágrafo de uma seção.'],
  props: [
    { name: 'text', type: 'string', required: true, description: 'Conteúdo. Trechos entre ** viram negrito.' },
    { name: 'variant', type: "'lead'", description: 'Tipografia maior para abertura.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { variant: '', text: 'A FT oferece **apoio pedagógico** e atendimento da coordenação durante todo o semestre.' },
      controls: [
        { kind: 'select', name: 'variant', label: 'Variante', options: ['', 'lead'] },
        { kind: 'text', name: 'text', label: 'Texto', multiline: true },
      ],
      render: (v) => <Paragraph variant={(v.variant || undefined) as 'lead' | undefined} text={v.text as string} />,
      jsx: (v) => toJsx('Paragraph', compact({ variant: v.variant, text: v.text })),
      json: (v) => ({ type: 'paragraph', ...compact({ variant: v.variant, text: v.text }) }),
    },
    {
      title: 'renderEmphasis em outros componentes',
      description: 'O utilitário pode ser usado em qualquer texto vindo do conteúdo.',
      render: () => <p>{renderEmphasis('Prazo **improrrogável** para entrega.')}</p>,
      jsx: () => `import { renderEmphasis } from '@/components/blocks/renderEmphasis';\n\n<p>{renderEmphasis('Prazo **improrrogável** para entrega.')}</p>`,
    },
  ],
};

// Steps ---------------------------------------------------------------------

const STEP_ITEMS = [
  { title: 'Inscrição', text: 'Preencha o formulário no período indicado pela DAC.' },
  { title: 'Análise', text: 'A coordenação confere os documentos enviados.', detail: 'Pode levar alguns dias úteis.' },
  { title: 'Resultado', text: 'O parecer chega pelo e-mail institucional.' },
];

const steps: ComponentDoc = {
  id: 'steps',
  name: 'Steps',
  category: 'blocos',
  sources: ['src/components/blocks/Steps/Steps.tsx'],
  blockType: 'steps',
  summary:
    'Etapas, fases ou períodos em sequência. Os itens vêm do conteúdo ou de um conjunto de procedimentos de src/data. Sem selo, o marcador é o número da etapa.',
  whenToUse: ['Procedimentos com ordem definida, como matrícula, estágio ou TCC.', 'Linhas do tempo curtas.'],
  props: [
    { name: 'items', type: '{ id?, badge?, title, text, detail? }[]', description: 'Etapas do conteúdo.' },
    { name: 'source', type: '{ dataset: StepDataset; badgePrefix: string }', description: 'Etapas de src/data, com prefixo do marcador.' },
    { name: 'headingLevel', type: "'h3' | 'h4'", default: "'h4'", description: 'Nível do título de cada etapa.' },
    { name: 'id', type: 'string', description: 'Âncora da lista.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { badges: false },
      controls: [{ kind: 'boolean', name: 'badges', label: 'Selos personalizados' }],
      render: (v) => <Steps items={STEP_ITEMS.map((item, i) => (v.badges ? { ...item, badge: `Fase ${i + 1}` } : item))} />,
      jsx: (v) => toJsx('Steps', { items: STEP_ITEMS.map((item, i) => (v.badges ? { badge: `Fase ${i + 1}`, ...item } : item)) }),
      json: (v) => ({ type: 'steps', items: STEP_ITEMS.map((item, i) => (v.badges ? { badge: `Fase ${i + 1}`, ...item } : item)) }),
    },
    {
      title: 'A partir de um conjunto de dados',
      render: () => <Steps source={{ dataset: 'tccProcedures', badgePrefix: 'Etapa' }} />,
      jsx: () => toJsx('Steps', { source: { dataset: 'tccProcedures', badgePrefix: 'Etapa' } }),
      json: () => ({ type: 'steps', source: { dataset: 'tccProcedures', badgePrefix: 'Etapa' } }),
    },
  ],
};

// Table ---------------------------------------------------------------------

const TABLE_COLUMNS: TableColumn[] = [
  { label: 'Critério' },
  { label: 'Estágio', tone: 'brand' },
  { label: 'Iniciação Científica', tone: 'accent' },
];
const TABLE_ROWS: TableRow[] = [
  { header: 'Foco', cells: [{ text: 'Mercado' }, { text: 'Pesquisa' }] },
  { header: 'Bolsa', cells: [{ pill: { label: 'Comum', tone: 'success' } }, { pill: { label: 'Por edital', tone: 'warning' } }] },
  { header: 'Créditos', cells: [{ text: 'Sim', note: 'Quando obrigatório no currículo' }, { text: 'Depende do curso' }] },
];

const table: ComponentDoc = {
  id: 'table',
  name: 'Table',
  category: 'blocos',
  sources: ['src/components/blocks/Table/Table.tsx'],
  blockType: 'table',
  summary:
    'Tabela com rolagem horizontal no celular. A primeira célula de cada linha pode ser o cabeçalho da linha; colunas e etiquetas aceitam tom. TableBlockView resolve linhas de um conjunto de src/data.',
  whenToUse: ['Comparar opções em vários critérios.', 'Evite para listas simples: use Cards ou Links.'],
  props: [
    { name: 'columns', type: 'TableColumn[]', required: true, description: 'Cabeçalhos, com tom opcional.' },
    { name: 'rows', type: 'TableRow[]', required: true, description: 'Linhas. header vira o cabeçalho da linha.' },
    { name: 'source', type: 'TableDataset', description: 'Somente em TableBlockView e no JSON: linhas de src/data.' },
    { name: 'ariaLabel', type: 'string', description: 'Nome acessível da tabela. Recomendado.' },
    { name: 'id', type: 'string', description: 'Âncora da tabela.' },
  ],
  examples: [
    {
      title: 'Comparativo',
      render: () => <Table ariaLabel="Estágio e Iniciação Científica" columns={TABLE_COLUMNS} rows={TABLE_ROWS} />,
      jsx: () => toJsx('Table', { ariaLabel: 'Estágio e Iniciação Científica', columns: TABLE_COLUMNS, rows: TABLE_ROWS }),
      json: () => ({ type: 'table', ariaLabel: 'Estágio e Iniciação Científica', columns: TABLE_COLUMNS, rows: TABLE_ROWS }),
    },
    ...realBlockExample('table', (block) => Boolean(block.source)),
  ],
  accessibility: ['Cabeçalhos usam th com scope de coluna e de linha.', 'Informe ariaLabel para leitores de tela.'],
};

// Media ---------------------------------------------------------------------

const media: ComponentDoc = {
  id: 'media',
  name: 'Media',
  category: 'blocos',
  sources: ['src/components/blocks/Media/Media.tsx'],
  blockType: 'media',
  summary: 'Imagens com legenda via next/image. Um item ocupa a largura toda; vários formam uma grade de duas colunas.',
  whenToUse: ['Mostrar locais do campus, mapas ou materiais visuais.', 'Sempre com texto alternativo descritivo.'],
  props: [
    { name: 'items', type: '{ image: ImageContent; caption?; tag?; title?; description? }[]', required: true, description: 'Imagens com src, alt, width e height.' },
  ],
  examples: [
    {
      title: 'Uma imagem',
      render: () => (
        <Media
          items={[
            {
              image: { src: '/images/campus-ft-historico.jpg', alt: 'Prédio histórico da FT', width: 1124, height: 1019 },
              caption: 'Prédio histórico da Faculdade de Tecnologia',
            },
          ]}
        />
      ),
      json: () => ({
        type: 'media',
        items: [
          {
            image: { src: '/images/campus-ft-historico.jpg', alt: 'Prédio histórico da FT', width: 1124, height: 1019 },
            caption: 'Prédio histórico da Faculdade de Tecnologia',
          },
        ],
      }),
    },
    {
      title: 'Grade com descrição de local',
      render: () => (
        <Media
          items={[
            {
              image: { src: '/images/biblioteca.png', alt: 'Biblioteca da FT', width: 1200, height: 450 },
              tag: 'Estudo',
              title: 'Biblioteca',
              description: 'Salas de estudo e acervo.',
            },
            {
              image: { src: '/images/campus-auditorio.jpg', alt: 'Auditório do campus', width: 259, height: 174 },
              tag: 'Eventos',
              title: 'Auditório',
              description: 'Palestras e recepção de calouros.',
            },
          ]}
        />
      ),
      json: () => ({
        type: 'media',
        items: [
          { image: { src: '/images/biblioteca.png', alt: 'Biblioteca da FT', width: 1200, height: 450 }, tag: 'Estudo', title: 'Biblioteca', description: 'Salas de estudo e acervo.' },
        ],
      }),
    },
  ],
  accessibility: ['alt descreve o conteúdo da imagem, não repete a legenda.'],
};

// Links ---------------------------------------------------------------------

const LINK_ITEMS = [
  { href: DAC, title: 'Diretoria Acadêmica', description: 'Calendário, matrícula e documentos oficiais.', meta: 'dac.unicamp.br' },
  { href: '/academico', title: 'Guia acadêmico', description: 'Regras de curso explicadas pelo guia.' },
];

const links: ComponentDoc = {
  id: 'links',
  name: 'Links',
  category: 'blocos',
  sources: ['src/components/blocks/Links/Links.tsx'],
  blockType: 'links',
  summary: 'Lista de links para fontes e documentos oficiais. Endereços internos usam o roteador; os demais abrem em nova janela com ícone de saída.',
  whenToUse: ['Encaminhar para fontes canônicas da Unicamp e da DAC, como pede a ADR 0004.'],
  props: [{ name: 'items', type: '{ href, title, description?, meta? }[]', required: true, description: 'meta mostra o endereço resumido.' }],
  examples: [
    {
      title: 'Interno e externo',
      render: () => <Links items={LINK_ITEMS} />,
      jsx: () => toJsx('Links', { items: LINK_ITEMS }),
      json: () => ({ type: 'links', items: LINK_ITEMS }),
    },
  ],
};

// ActionButton --------------------------------------------------------------

const actionButton: ComponentDoc = {
  id: 'action-button',
  name: 'ActionButton e ActionRow',
  category: 'blocos',
  sources: ['src/components/blocks/ActionButton/ActionButton.tsx'],
  summary:
    'Botão de ação dos blocos. Links internos usam o roteador e recebem seta; externos abrem em nova janela e recebem o ícone de saída. ActionRow agrupa ações com a primeira em destaque.',
  whenToUse: ['Ações dentro de Callout, Panel e Card. Esses blocos já o usam; no JSON basta preencher actions.'],
  props: [
    { name: 'action', type: 'LinkAction', required: true, description: 'label, href, external e ariaLabel.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'link'", default: "'primary'", description: 'Peso visual.' },
    { name: 'icon', type: 'IconKey', description: 'Ícone antes do rótulo.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { variant: 'primary', label: 'Abrir calendário', external: true, icon: 'calendar' },
      controls: [
        { kind: 'select', name: 'variant', label: 'Variante', options: ['primary', 'secondary', 'link'] },
        { kind: 'text', name: 'label', label: 'Rótulo' },
        { kind: 'boolean', name: 'external', label: 'Link externo' },
        { kind: 'select', name: 'icon', label: 'Ícone', options: ['', ...ICON_OPTIONS] },
      ],
      render: (v) => (
        <ActionButton
          variant={v.variant as ActionButtonVariant}
          icon={(v.icon || undefined) as IconKey | undefined}
          action={{ label: v.label as string, href: v.external ? DAC : '/academico', external: Boolean(v.external) || undefined }}
        />
      ),
      jsx: (v) =>
        toJsx(
          'ActionButton',
          compact({
            variant: v.variant,
            icon: v.icon,
            action: compact({ label: v.label, href: v.external ? DAC : '/academico', external: v.external }),
          })
        ),
    },
    {
      title: 'ActionRow',
      render: () => (
        <ActionRow
          actions={[
            { label: 'Principal', href: '/academico' },
            { label: 'Secundária', href: DAC, external: true },
          ]}
        />
      ),
      jsx: () => toJsx('ActionRow', { actions: [{ label: 'Principal', href: '/academico' }, { label: 'Secundária', href: DAC, external: true }] }),
    },
  ],
};

// CopyTemplate --------------------------------------------------------------

const COPY_TEMPLATE = {
  title: 'Modelo de e-mail para a coordenação',
  buttonTitle: 'Copiar modelo de e-mail',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  template: 'Prezada coordenação,\n\nMeu nome é [Seu Nome], RA [Seu RA].\nGostaria de solicitar [pedido].\n\nAtenciosamente,\n[Seu Nome]',
};

const copyTemplate: ComponentDoc = {
  id: 'copy-template',
  name: 'CopyTemplate',
  category: 'blocos',
  sources: ['src/components/blocks/CopyTemplate/CopyTemplate.tsx'],
  blockType: 'copyTemplate',
  summary: 'Modelo de texto pronto com botão de cópia e compartilhamento opcional. Com trackAction, a cópia é registrada na telemetria da seção.',
  whenToUse: ['Modelos de e-mail e mensagens que o estudante adapta e envia.'],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Título da caixa.' },
    { name: 'template', type: 'string', required: true, description: 'Texto copiado. Use \\n para quebras de linha no JSON.' },
    { name: 'copyLabel', type: 'string', required: true, description: 'Rótulo do botão.' },
    { name: 'copiedLabel', type: 'string', required: true, description: 'Rótulo após copiar.' },
    { name: 'buttonTitle', type: 'string', required: true, description: 'Dica do botão.' },
    { name: 'trackAction', type: 'string', description: 'Nome da ação registrada na seção rastreada.' },
    { name: 'share', type: 'ShareContent', description: 'Botões de compartilhamento abaixo do modelo.' },
    { name: 'id', type: 'string', description: 'Âncora.' },
  ],
  examples: [
    {
      title: 'Modelo simples',
      render: () => <CopyTemplate {...COPY_TEMPLATE} />,
      jsx: () => toJsx('CopyTemplate', COPY_TEMPLATE),
      json: () => ({ type: 'copyTemplate', ...COPY_TEMPLATE }),
    },
  ],
};

// PromptAutomation ----------------------------------------------------------

const promptAutomation: ComponentDoc = {
  id: 'prompt-automation',
  name: 'PromptAutomation',
  category: 'blocos',
  sources: ['src/components/blocks/PromptAutomation/PromptAutomation.tsx'],
  blockType: 'promptAutomation',
  summary: 'Passo a passo de automação com botão que copia um prompt pronto de src/data/prompts, seguido de ações.',
  whenToUse: ['Tutoriais de IA em que o estudante copia um prompt e executa em outra ferramenta.'],
  props: [
    { name: 'icon', type: 'IconKey', required: true, description: 'Ícone do cabeçalho.' },
    { name: 'title', type: 'string', required: true, description: 'Título.' },
    { name: 'subtitle', type: 'string', required: true, description: 'Subtítulo.' },
    { name: 'paragraphs', type: 'string[]', required: true, description: 'Parágrafos com destaque em **texto**.' },
    { name: 'stepsTitle', type: 'string', required: true, description: 'Título da lista de passos.' },
    { name: 'steps', type: 'LabeledText[]', required: true, description: 'Passos numerados.' },
    { name: 'prompt', type: "'geminiSyllabusPrompt'", required: true, description: 'Chave do prompt em src/data/prompts.' },
    { name: 'copy', type: '{ label, copiedLabel, ariaLabel }', required: true, description: 'Rótulos do botão de cópia.' },
    { name: 'actions', type: 'LinkAction[]', required: true, description: 'Links após o botão de cópia.' },
  ],
  examples: [
    ...realBlockExample('promptAutomation'),
    {
      title: 'Uso em JSX',
      render: () => (
        <PromptAutomation
          icon="sparkles"
          title="Gere sua agenda"
          subtitle="Do plano de ensino para o calendário"
          paragraphs={['Use o prompt pronto para extrair **todas as datas** do plano de ensino.']}
          stepsTitle="Passos"
          steps={[
            { label: 'Copie:', text: 'o prompt com o botão abaixo.' },
            { label: 'Cole:', text: 'no assistente junto com o PDF.' },
          ]}
          prompt="geminiSyllabusPrompt"
          copy={{ label: 'Copiar prompt', copiedLabel: 'Copiado', ariaLabel: 'Copiar prompt de calendário' }}
          actions={[{ label: 'Ver guia de IA', href: '/estudos-ia' }]}
        />
      ),
      jsx: () =>
        toJsx('PromptAutomation', {
          icon: 'sparkles',
          title: 'Gere sua agenda',
          subtitle: 'Do plano de ensino para o calendário',
          paragraphs: ['Use o prompt pronto para extrair **todas as datas** do plano de ensino.'],
          stepsTitle: 'Passos',
          steps: [{ label: 'Copie:', text: 'o prompt com o botão abaixo.' }],
          prompt: 'geminiSyllabusPrompt',
          copy: { label: 'Copiar prompt', copiedLabel: 'Copiado', ariaLabel: 'Copiar prompt de calendário' },
          actions: [{ label: 'Ver guia de IA', href: '/estudos-ia' }],
        }),
    },
  ],
};

// Grid e Flow ---------------------------------------------------------------

const grid: ComponentDoc = {
  id: 'grid',
  name: 'Grid',
  category: 'blocos',
  sources: ['src/components/blocks/Grid/Grid.tsx'],
  summary: 'Grade responsiva compartilhada pelos blocos: uma coluna no celular e até três no desktop.',
  whenToUse: ['Base de Cards, Steps, Links e Media. Use direto ao criar um novo bloco em grade.'],
  props: [
    { name: 'children', type: 'ReactNode', required: true, description: 'Itens da grade.' },
    { name: 'columns', type: '1 | 2 | 3', default: '3', description: 'Colunas no desktop.' },
    { name: 'id', type: 'string', description: 'Âncora.' },
    { name: 'className', type: 'string', description: 'Classe extra.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { columns: 3, count: 6 },
      controls: [
        { kind: 'select', name: 'columns', label: 'Colunas', options: [1, 2, 3] },
        { kind: 'number', name: 'count', label: 'Itens', min: 1, max: 9 },
      ],
      render: (v) => (
        <Grid columns={Number(v.columns) as GridColumns}>
          {Array.from({ length: Number(v.count) }, (_, i) => (
            <SampleBox key={i} label={`Item ${i + 1}`} />
          ))}
        </Grid>
      ),
      jsx: (v) => toJsx('Grid', { columns: Number(v.columns) }, '{itens}'),
    },
  ],
};

const flow: ComponentDoc = {
  id: 'flow',
  name: 'Flow',
  category: 'blocos',
  sources: ['src/components/blocks/Flow/Flow.tsx'],
  summary: 'Coluna com espaçamento vertical padronizado entre os filhos. É o ritmo vertical de BlockList.',
  whenToUse: ['sm entre linhas de uma lista, md entre itens, lg entre blocos e xl entre subseções.'],
  props: [
    { name: 'children', type: 'ReactNode', required: true, description: 'Itens empilhados.' },
    { name: 'gap', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'lg'", description: 'Espaço entre os filhos.' },
    { name: 'id', type: 'string', description: 'Âncora.' },
    { name: 'className', type: 'string', description: 'Classe extra.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { gap: 'lg' },
      controls: [{ kind: 'select', name: 'gap', label: 'Espaço', options: ['sm', 'md', 'lg', 'xl'] }],
      render: (v) => (
        <Flow gap={v.gap as FlowGap}>
          <SampleBox label="Bloco 1" />
          <SampleBox label="Bloco 2" />
          <SampleBox label="Bloco 3" />
        </Flow>
      ),
      jsx: (v) => toJsx('Flow', { gap: v.gap }, '{blocos}'),
    },
  ],
};

// BlockRenderer -------------------------------------------------------------

const SAMPLE_BLOCKS: ContentBlock[] = [
  { type: 'heading', level: 3, icon: 'compass', title: 'Primeiros dias' },
  { type: 'paragraph', text: 'Uma lista de blocos vira uma coluna com o **espaçamento padrão** do site.' },
  { type: 'callout', tone: 'tip', icon: 'lightbulb', title: 'Dica', text: 'Guarde seu RA, ele é pedido em quase tudo.' },
];

const blockRenderer: ComponentDoc = {
  id: 'block-renderer',
  name: 'BlockRenderer e BlockList',
  category: 'blocos',
  sources: ['src/components/blocks/BlockRenderer/BlockRenderer.tsx'],
  summary:
    'Traduz um bloco do contrato de conteúdo para o componente que o apresenta. BlockList renderiza uma lista de blocos dentro de Flow. É a ponte entre os JSON de src/content e os componentes.',
  whenToUse: [
    'Renderizar blocos vindos de um documento de conteúdo.',
    'Ao criar um novo tipo de bloco: adicione o tipo em src/content/schema.ts e o caso no switch, que falha na compilação se faltar.',
  ],
  props: [
    { name: 'block', type: 'ContentBlock', required: true, description: 'BlockRenderer: um bloco do contrato.' },
    { name: 'blocks', type: 'ContentBlock[]', required: true, description: 'BlockList: lista de blocos.' },
  ],
  examples: [
    {
      title: 'Lista de blocos',
      render: () => <BlockList blocks={SAMPLE_BLOCKS} />,
      jsx: () => toJsx('BlockList', { blocks: SAMPLE_BLOCKS }),
      json: () => SAMPLE_BLOCKS,
    },
  ],
  notes: [
    'Componentes de domínio entram no conteúdo com o bloco component, por exemplo { "type": "component", "name": "AcademicCalendar" }.',
  ],
};

export const blockDocs: ComponentDoc[] = [
  blockRenderer,
  callout,
  cards,
  panel,
  heading,
  paragraph,
  steps,
  table,
  media,
  links,
  actionButton,
  copyTemplate,
  promptAutomation,
  grid,
  flow,
];
