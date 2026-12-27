import React, { useState } from 'react';
import { AudienceAxisBar } from '@/components/AudienceAxisBar/AudienceAxisBar';
import { DocSidebar, type TopicItem } from '@/components/DocSidebar/DocSidebar';
import { Footer } from '@/components/Footer/Footer';
import { JourneyFilter, type JourneyStage } from '@/components/JourneyFilter/JourneyFilter';
import { JourneyStageHeader } from '@/components/JourneyStageHeader/JourneyStageHeader';
import { MobileTopicPills } from '@/components/MobileTopicPills/MobileTopicPills';
import { SearchModal } from '@/components/SearchModal/SearchModal';
import { HeroAiSearch } from '@/components/HeroAiSearch/HeroAiSearch';
import { SecondarySectionsToggle } from '@/components/SecondarySectionsToggle/SecondarySectionsToggle';
import { toJsx } from '../serialize';
import type { ComponentDoc } from '../types';
import { LiveElsewhere, OpenButton } from './demo';
import { noop } from './helpers';

const TOPICS: TopicItem[] = [
  { id: 'demo-matricula', title: 'Matrícula', subtopics: [{ id: 'demo-prazos', title: 'Prazos' }, { id: 'demo-documentos', title: 'Documentos' }] },
  { id: 'demo-estagio', title: 'Estágio' },
  { id: 'demo-formatura', title: 'Formatura' },
];

type Context = 'academico' | 'carreira';

function JourneyFilterDemo({ pageContext }: { pageContext: Context }) {
  const [stage, setStage] = useState<JourneyStage>('all');
  return <JourneyFilter currentStage={stage} onSelectStage={setStage} pageContext={pageContext} />;
}

function SecondaryToggleDemo({ count, title, subtitle }: { count: number; title: string; subtitle: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <SecondarySectionsToggle isOpen={open} onToggle={() => setOpen((value) => !value)} count={count} title={title} subtitle={subtitle} />
    </div>
  );
}

function SearchModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OpenButton label="Abrir busca" onClick={() => setOpen(true)} />
      <SearchModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

const navbar: ComponentDoc = {
  id: 'navbar',
  name: 'Navbar',
  category: 'navegacao',
  sources: ['src/components/Navbar/Navbar.tsx'],
  summary:
    'Cabeçalho global com logotipo, menus de seções de src/data/headerTopics, busca, perfil do estudante e menu móvel. Abre a SearchModal com Ctrl K ou Cmd K e a StudentProfileModal pelo botão de perfil.',
  whenToUse: ['Já incluído no layout raiz. Não renderize em páginas.'],
  usedIn: ['Todas as páginas'],
  props: [],
  examples: [
    {
      title: 'Em uso nesta página',
      render: () => <LiveElsewhere text="A Navbar está no topo desta página. Teste os menus, a busca com Ctrl K e o botão de perfil." />,
      jsx: () => `// src/app/layout.tsx\n<PreferencesProvider>\n  <Navbar />\n  <main id="main-content">{children}</main>\n</PreferencesProvider>`,
    },
  ],
  notes: ['Os itens do menu vêm de src/data/headerTopics e os rótulos de src/content/ui/navbar.json.'],
  accessibility: ['O link para pular ao conteúdo principal fica no layout raiz, antes da Navbar.'],
};

const footer: ComponentDoc = {
  id: 'footer',
  name: 'Footer',
  category: 'navegacao',
  sources: ['src/components/Footer/Footer.tsx'],
  summary: 'Rodapé global com links institucionais, contato do projeto e créditos. Textos em src/content/ui/footer.json.',
  whenToUse: ['Já incluído no layout raiz.'],
  usedIn: ['Todas as páginas'],
  props: [],
  examples: [{ title: 'Ao vivo', wide: true, render: () => <Footer />, jsx: () => '<Footer />' }],
};

const docSidebar: ComponentDoc = {
  id: 'doc-sidebar',
  name: 'DocSidebar',
  category: 'navegacao',
  sources: ['src/components/DocSidebar/DocSidebar.tsx'],
  summary:
    'Sumário lateral das páginas de guia. Acompanha a rolagem e marca o tópico visível, expande só o grupo ativo e, no celular, vira um botão flutuante que abre a lista.',
  whenToUse: ['Navegação dentro de páginas longas. GuidePage já o inclui.'],
  props: [
    { name: 'topics', type: 'TopicItem[]', required: true, description: 'Tópicos com id da âncora, título e subtópicos opcionais.' },
    { name: 'title', type: 'string', default: 'texto de sidebar.json', description: 'Título do sumário.' },
  ],
  examples: [
    {
      title: 'Com subtópicos',
      description: 'As âncoras deste exemplo não existem na página, então o destaque por rolagem não muda.',
      render: () => (
        <div style={{ maxWidth: 300 }}>
          <DocSidebar topics={TOPICS} title="Nesta página" />
        </div>
      ),
      jsx: () => toJsx('DocSidebar', { topics: TOPICS, title: 'Nesta página' }),
    },
  ],
  accessibility: ['É um nav com aria-label e marca o item atual com aria-current.'],
};

const mobileTopicPills: ComponentDoc = {
  id: 'mobile-topic-pills',
  name: 'MobileTopicPills',
  category: 'navegacao',
  sources: ['src/components/MobileTopicPills/MobileTopicPills.tsx'],
  summary: 'Atalhos horizontais para os tópicos da página, visíveis só abaixo de 1024px. No desktop, o DocSidebar cumpre esse papel.',
  whenToUse: ['Junto do DocSidebar em páginas longas, como faz JourneyGuidePage.'],
  props: [{ name: 'topics', type: 'TopicItem[]', required: true, description: 'Tópicos exibidos como pílulas.' }],
  examples: [
    {
      title: 'Pílulas',
      description: 'Reduza a janela para menos de 1024px para ver o componente.',
      render: () => <MobileTopicPills topics={TOPICS} />,
      jsx: () => toJsx('MobileTopicPills', { topics: TOPICS }),
    },
  ],
};

const searchModal: ComponentDoc = {
  id: 'search-modal',
  name: 'SearchModal',
  category: 'navegacao',
  sources: ['src/components/SearchModal/SearchModal.tsx'],
  summary:
    'Busca local sobre o índice vetorizado de src/data/searchIndex.ts, com resultados por categoria e navegação por teclado. Funciona sem rede.',
  whenToUse: ['A Navbar já controla a busca global. Renderize outra instância só em fluxos próprios.'],
  props: [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Controla a exibição.' },
    { name: 'onClose', type: '() => void', required: true, description: 'Chamado ao fechar por Esc, botão ou clique fora.' },
  ],
  examples: [
    {
      title: 'Controlada',
      render: () => <SearchModalDemo />,
      jsx: () => `const [open, setOpen] = useState(false);\n\n<button onClick={() => setOpen(true)}>Buscar</button>\n<SearchModal isOpen={open} onClose={() => setOpen(false)} />`,
    },
  ],
  notes: ['Ao adicionar tópicos ou rotas, rode npm run vectorize para atualizar o índice.'],
};

const heroAiSearch: ComponentDoc = {
  id: 'hero-ai-search',
  name: 'HeroAiSearch',
  category: 'navegacao',
  sources: ['src/components/HeroAiSearch/HeroAiSearch.tsx'],
  summary:
    'Barra centralizada de busca instantânea e perguntas com IA no hero da página inicial, com chips rápidos adaptados ao curso e à fase do estudante.',
  whenToUse: ['Na primeira dobra da página inicial para busca imediata ou consulta assistida por Gemini.'],
  usedIn: ['/'],
  props: [],
  examples: [
    {
      title: 'Ao vivo',
      wide: true,
      render: () => <HeroAiSearch />,
      jsx: () => '<HeroAiSearch />',
    },
  ],
  notes: ['Reaproveita createSearchEngine de src/services/searchEngine/ sem duplicar adaptadores.'],
};

const journeyFilter: ComponentDoc = {
  id: 'journey-filter',
  name: 'JourneyFilter',
  category: 'navegacao',
  sources: ['src/components/JourneyFilter/JourneyFilter.tsx'],
  summary: 'Seletor de etapa da jornada: todas, calouro, meio de curso ou formando. Ao escolher uma etapa, rola até #trilha-prioritaria quando existe.',
  whenToUse: ['No topo de páginas organizadas por etapa. JourneyGuidePage já o inclui.'],
  props: [
    { name: 'currentStage', type: "'all' | 'calouro' | 'meio' | 'formando'", required: true, description: 'Etapa ativa.' },
    { name: 'onSelectStage', type: '(stage: JourneyStage) => void', required: true, description: 'Chamado ao escolher uma etapa.' },
    { name: 'pageContext', type: "'academico' | 'carreira'", required: true, description: 'Escolhe o subtítulo.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { pageContext: 'academico' },
      controls: [{ kind: 'select', name: 'pageContext', label: 'Contexto', options: ['academico', 'carreira'] }],
      render: (v) => <JourneyFilterDemo key={String(v.pageContext)} pageContext={v.pageContext as Context} />,
      jsx: (v) =>
        `const [stage, setStage] = useState<JourneyStage>('all');\n\n<JourneyFilter\n  currentStage={stage}\n  onSelectStage={setStage}\n  pageContext="${v.pageContext}"\n/>`,
    },
  ],
  notes: [
    'As etapas se ajustam à largura do próprio filtro, por container query, e não à da janela: quatro lado a lado a partir de 52rem, duas a partir de 30rem e uma abaixo disso.',
  ],
  accessibility: ['Cada etapa é um botão com aria-pressed.'],
};

const journeyStageHeader: ComponentDoc = {
  id: 'journey-stage-header',
  name: 'JourneyStageHeader',
  category: 'navegacao',
  sources: ['src/components/JourneyStageHeader/JourneyStageHeader.tsx'],
  summary: 'Cabeçalho da trilha prioritária com objetivos da etapa escolhida e botão para voltar a ver tudo. Textos em src/content/data/journeyStages.json.',
  whenToUse: ['Logo abaixo do JourneyFilter quando há uma etapa selecionada.'],
  props: [
    { name: 'stage', type: "'calouro' | 'meio' | 'formando'", required: true, description: 'Etapa exibida.' },
    { name: 'pageContext', type: "'academico' | 'carreira'", required: true, description: 'Conjunto de objetivos.' },
    { name: 'onReset', type: '() => void', required: true, description: 'Volta para todas as etapas.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { stage: 'calouro', pageContext: 'academico' },
      controls: [
        { kind: 'select', name: 'stage', label: 'Etapa', options: ['calouro', 'meio', 'formando'] },
        { kind: 'select', name: 'pageContext', label: 'Contexto', options: ['academico', 'carreira'] },
      ],
      render: (v) => <JourneyStageHeader stage={v.stage as 'calouro'} pageContext={v.pageContext as Context} onReset={noop} />,
      jsx: (v) => `<JourneyStageHeader\n  stage="${v.stage}"\n  pageContext="${v.pageContext}"\n  onReset={() => setStage('all')}\n/>`,
    },
  ],
};

const secondaryToggle: ComponentDoc = {
  id: 'secondary-sections-toggle',
  name: 'SecondarySectionsToggle',
  category: 'navegacao',
  sources: ['src/components/SecondarySectionsToggle/SecondarySectionsToggle.tsx'],
  summary: 'Botão que mostra ou recolhe as seções de outras etapas, com a contagem de seções escondidas.',
  whenToUse: ['Ao final de páginas com etapa selecionada. JourneyGuidePage já o inclui.'],
  props: [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Estado atual.' },
    { name: 'onToggle', type: '() => void', required: true, description: 'Alterna o estado.' },
    { name: 'count', type: 'number', required: true, description: 'Seções recolhidas.' },
    { name: 'title', type: 'string', default: 'texto padrão', description: 'Título.' },
    { name: 'subtitle', type: 'string', default: 'texto padrão', description: 'Subtítulo.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { count: 4, title: 'Outros tópicos', subtitle: 'Seções de outras etapas' },
      controls: [
        { kind: 'number', name: 'count', label: 'Seções', min: 0, max: 20 },
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'subtitle', label: 'Subtítulo' },
      ],
      render: (v) => <SecondaryToggleDemo count={Number(v.count)} title={v.title as string} subtitle={v.subtitle as string} />,
      jsx: (v) =>
        `const [open, setOpen] = useState(false);\n\n<SecondarySectionsToggle\n  isOpen={open}\n  onToggle={() => setOpen(!open)}\n  count={${Number(v.count)}}\n  title="${v.title}"\n  subtitle="${v.subtitle}"\n/>`,
    },
  ],
  accessibility: ['Usa aria-expanded para anunciar o estado.'],
};

const audienceAxisBar: ComponentDoc = {
  id: 'audience-axis-bar',
  name: 'AudienceAxisBar',
  category: 'navegacao',
  sources: ['src/components/AudienceAxisBar/AudienceAxisBar.tsx'],
  summary: 'Atalhos por perfil de público, de futuro ingressante a formando, com dados de src/data/audienceProfiles.',
  whenToUse: ['Pontos de entrada por perfil, como na página inicial.'],
  usedIn: ['/'],
  props: [],
  examples: [{ title: 'Ao vivo', wide: true, render: () => <AudienceAxisBar />, jsx: () => '<AudienceAxisBar />' }],
};

export const navigationDocs: ComponentDoc[] = [
  navbar,
  footer,
  docSidebar,
  mobileTopicPills,
  searchModal,
  heroAiSearch,
  journeyFilter,
  journeyStageHeader,
  secondaryToggle,
  audienceAxisBar,
];
