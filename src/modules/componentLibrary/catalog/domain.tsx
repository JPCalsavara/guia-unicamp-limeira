import React, { useState } from 'react';
import { AcademicCalendar } from '@/components/AcademicCalendar/AcademicCalendar';
import { BsiTadsModule } from '@/components/BsiTadsModule/BsiTadsModule';
import { ChecklistFormatura } from '@/components/ChecklistFormatura/ChecklistFormatura';
import { ComplementaryHoursCalculator } from '@/components/ComplementaryHoursCalculator/ComplementaryHoursCalculator';
import { CurriculumGrids } from '@/components/CurriculumGrids/CurriculumGrids';
import { LatexCodeBlock } from '@/components/LatexCodeBlock/LatexCodeBlock';
import { MapMoradia } from '@/components/MapMoradia/MapMoradia';
import { OrganizationDirectory } from '@/components/OrganizationDirectory/OrganizationDirectory';
import { VideoModal } from '@/components/OrganizationDirectory/VideoModal';
import { PartnerShowcase } from '@/components/PartnerShowcase/PartnerShowcase';
import { PromptBox } from '@/components/PromptBox/PromptBox';
import { SelectionJourneyTrail } from '@/components/SelectionJourneyTrail/SelectionJourneyTrail';
import { TableBsiTads } from '@/components/TableBsiTads/TableBsiTads';
import { AiMarket } from '@/components/career/AiMarket/AiMarket';
import { BsiTadsCoordination } from '@/components/career/BsiTadsCoordination/BsiTadsCoordination';
import { CareerProjects } from '@/components/career/CareerProjects/CareerProjects';
import { CareerYMatrix } from '@/components/career/CareerYMatrix/CareerYMatrix';
import { CompanyShowcase } from '@/components/career/CompanyShowcase/CompanyShowcase';
import { HackathonPrograms } from '@/components/career/HackathonPrograms/HackathonPrograms';
import { RemoteGlobalWork } from '@/components/career/RemoteGlobalWork/RemoteGlobalWork';
import { SalarySurvey } from '@/components/career/SalarySurvey/SalarySurvey';
import { SelectionTrail } from '@/components/career/SelectionTrail/SelectionTrail';
import { selectionJourneyData, veteransNetworkData } from '@/data/careerExpanded';
import type { DomainComponentBlock } from '@/content/schema';
import { findDomainComponentRoutes } from '../realContent';
import type { CategoryId, ComponentDoc } from '../types';
import { LiveElsewhere, OpenButton } from './demo';

type DomainName = Exclude<DomainComponentBlock, { name: 'BsiTadsModule' }>['name'];

interface DomainSpec {
  id: string;
  name: DomainName | 'TableBsiTads';
  // Falso quando o componente nao e um bloco de conteudo por si
  block?: boolean;
  category: CategoryId;
  source: string;
  summary: string;
  data: string;
  Component: React.ComponentType;
  notes?: string[];
}

// Componente de dominio sem props: entra no conteudo pelo bloco component.
function domainDoc({ id, name, category, source, summary, data, Component, notes, block = true }: DomainSpec): ComponentDoc {
  return {
    id,
    name,
    category,
    sources: [source],
    blockType: block ? 'component' : undefined,
    summary,
    whenToUse: [
      'Componente de domínio: traz o próprio conteúdo e não recebe props.',
      block
        ? `Para incluir em uma página, adicione o bloco component com name ${name} no JSON da seção.`
        : 'Não é um bloco de conteúdo: entra nas páginas por meio de outro componente.',
    ],
    usedIn: block ? findDomainComponentRoutes(name) : undefined,
    props: [],
    examples: [
      {
        title: 'Ao vivo',
        wide: true,
        render: () => <Component />,
        jsx: () => `<${name} />`,
        json: block ? () => ({ type: 'component', name }) : undefined,
      },
    ],
    notes: [`Dados: ${data}.`, ...(notes ?? [])],
  };
}

function VideoModalDemo({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [open, setOpen] = useState(false);
  if (!youtubeId) {
    return <LiveElsewhere text="Informe o id de um vídeo do YouTube no controle acima para abrir o modal." />;
  }
  return (
    <>
      <OpenButton label="Abrir vídeo" onClick={() => setOpen(true)} />
      <VideoModal isOpen={open} onClose={() => setOpen(false)} youtubeId={youtubeId} title={title} />
    </>
  );
}

const academicSpecs: DomainSpec[] = [
  {
    id: 'academic-calendar',
    name: 'AcademicCalendar',
    category: 'academico',
    source: 'src/components/AcademicCalendar/AcademicCalendar.tsx',
    summary: 'Calendário acadêmico interativo no padrão SaaS sincronizado oficialmente da DAC para 2026 e 2027, com sub-sidebar de contagem regressiva, visões Semestre, Mês e Ano, filtro FT e FCA e exportação .ics nas datas exatas.',
    data: 'src/data/academicCalendar.ts, src/content/data/dacCalendarEvents.json, src/content/ui/academicCalendar.json, src/modules/calendar/dacParser.ts e src/modules/calendar/icsGenerator.ts',
    Component: AcademicCalendar,
    notes: [
      'Conforme o adendo da ADR 0004, os dias oficiais são gerados pelo script auditável scripts/sync-dac-calendar.ts a partir das páginas públicas da DAC, exibindo selo de sincronização e link oficial.',
      'O gerador puro RFC 5545 em src/modules/calendar/icsGenerator.ts é compartilhado com o planejador de horários.',
    ],
  },
  {
    id: 'checklist-formatura',
    name: 'ChecklistFormatura',
    category: 'academico',
    source: 'src/components/ChecklistFormatura/ChecklistFormatura.tsx',
    summary: 'Checklist interativo dos requisitos de integralização curricular, com barra de progresso salva no navegador.',
    data: 'graduationChecklistData em src/data/academic.ts',
    Component: ChecklistFormatura,
    notes: ['O progresso fica no localStorage com a chave ft_checklist_graduation.'],
  },
  {
    id: 'complementary-hours-calculator',
    name: 'ComplementaryHoursCalculator',
    category: 'academico',
    source: 'src/components/ComplementaryHoursCalculator/ComplementaryHoursCalculator.tsx',
    summary: 'Calculadora interativa de horas complementares e extensão baseada nas tabelas normativas oficiais dos cursos da FT, com tetos por categoria, limites semestrais e persistência local.',
    data: 'src/data/complementaryHours.ts, src/content/data/complementaryHours.json e src/content/ui/complementaryHoursCalculator.json',
    Component: ComplementaryHoursCalculator,
    notes: ['Os lançamentos ficam salvos no localStorage com a chave ft_complementary_hours_v1.'],
  },
  {
    id: 'curriculum-grids',
    name: 'CurriculumGrids',
    category: 'academico',
    source: 'src/components/CurriculumGrids/CurriculumGrids.tsx',
    summary: 'Grades curriculares de BSI e TADS semestre a semestre, em abas. Abre no curso do perfil salvo e liga cada disciplina ao caderno de horários da DAC.',
    data: 'CURRICULA_BY_COURSE em src/data/curricula.ts',
    Component: CurriculumGrids,
  },
  {
    id: 'table-bsi-tads',
    name: 'TableBsiTads',
    block: false,
    category: 'academico',
    source: 'src/components/TableBsiTads/TableBsiTads.tsx',
    summary: 'Quadro comparativo direto entre o bacharelado em Sistemas de Informação e o tecnólogo em Análise e Desenvolvimento de Sistemas.',
    data: 'courseComparisonData em src/data/academic.ts',
    Component: TableBsiTads,
    notes: ['Usado dentro do BsiTadsModule.'],
  },
  {
    id: 'map-moradia',
    name: 'MapMoradia',
    category: 'academico',
    source: 'src/components/MapMoradia/MapMoradia.tsx',
    summary: 'Mapa de regiões de moradia em Limeira com distância até FT e FCA, acesso ao restaurante, transporte e perfil típico, com visualização em tela cheia.',
    data: 'src/content/data/moradia.json',
    Component: MapMoradia,
  },
  {
    id: 'organization-directory',
    name: 'OrganizationDirectory',
    category: 'academico',
    source: 'src/components/OrganizationDirectory/OrganizationDirectory.tsx',
    summary: 'Diretório de entidades estudantis por categoria, com contatos, recrutamento e vídeo de apresentação quando a entidade tem um.',
    data: 'src/data/organizations.ts e src/content/data/organizations.json',
    Component: OrganizationDirectory,
  },
  {
    id: 'partner-showcase',
    name: 'PartnerShowcase',
    category: 'academico',
    source: 'src/components/PartnerShowcase/PartnerShowcase.tsx',
    summary: 'Vitrine de estabelecimentos parceiros por segmento, sempre com link para a fonte oficial de preços e condições.',
    data: 'src/data/localPartners.ts e src/content/data/localPartners.json',
    Component: PartnerShowcase,
  },
  {
    id: 'prompt-box',
    name: 'PromptBox',
    category: 'academico',
    source: 'src/components/PromptBox/PromptBox.tsx',
    summary: 'Caixa com o prompt completo para gerar um calendário iCalendar a partir do plano de ensino, com botão de cópia e atalho para o AI Studio.',
    data: 'geminiSyllabusPrompt em src/data/prompts.ts',
    Component: PromptBox,
  },
  {
    id: 'latex-code-block',
    name: 'LatexCodeBlock',
    category: 'carreira',
    source: 'src/components/LatexCodeBlock/LatexCodeBlock.tsx',
    summary: 'Bloco de código com modelo de currículo em LaTeX, botão de cópia e atalhos para o repositório do modelo e o Overleaf.',
    data: 'latexResumeTemplate em src/data/prompts.ts',
    Component: LatexCodeBlock,
  },
];

const careerSpecs: DomainSpec[] = [
  {
    id: 'ai-market',
    name: 'AiMarket',
    category: 'carreira',
    source: 'src/components/career/AiMarket/AiMarket.tsx',
    summary: 'Mercado depois da pandemia e o efeito da inteligência artificial na programação: perfil procurado, mitos e realidade.',
    data: 'postPandemicAndAiMarketData em src/data/careerExpanded.ts',
    Component: AiMarket,
  },
  {
    id: 'bsi-tads-coordination',
    name: 'BsiTadsCoordination',
    category: 'carreira',
    source: 'src/components/career/BsiTadsCoordination/BsiTadsCoordination.tsx',
    summary: 'Comparativo entre BSI e TADS do ponto de vista da carreira, com a orientação da coordenação.',
    data: 'bsiVsTadsCoordinatorData em src/data/careerExpanded.ts',
    Component: BsiTadsCoordination,
  },
  {
    id: 'career-projects',
    name: 'CareerProjects',
    category: 'carreira',
    source: 'src/components/career/CareerProjects/CareerProjects.tsx',
    summary: 'Catálogo de projetos de portfólio por categoria, montado com o bloco Cards.',
    data: 'careerProjectsData em src/data/careerExpanded.ts',
    Component: CareerProjects,
  },
  {
    id: 'career-y-matrix',
    name: 'CareerYMatrix',
    category: 'carreira',
    source: 'src/components/career/CareerYMatrix/CareerYMatrix.tsx',
    summary: 'Carreira em Y com trilhas técnica e de gestão, autoavaliação e vídeos de referência.',
    data: 'careerYMatrixData, careerSurveyData e careerVideosData em src/data/careerExpanded.ts',
    Component: CareerYMatrix,
  },
  {
    id: 'company-showcase',
    name: 'CompanyShowcase',
    category: 'carreira',
    source: 'src/components/career/CompanyShowcase/CompanyShowcase.tsx',
    summary: 'Vitrine de empresas de tecnologia com programas de entrada e perfil de contratação.',
    data: 'companiesShowcaseData em src/data/careerExpanded.ts',
    Component: CompanyShowcase,
  },
  {
    id: 'hackathon-programs',
    name: 'HackathonPrograms',
    category: 'carreira',
    source: 'src/components/career/HackathonPrograms/HackathonPrograms.tsx',
    summary: 'Guia de hackathons com formação de equipe, maratona em destaque e a Apple Developer Academy.',
    data: 'hackathonGuideData e appleDeveloperAcademyData em src/data/careerExpanded.ts',
    Component: HackathonPrograms,
  },
  {
    id: 'remote-global-work',
    name: 'RemoteGlobalWork',
    category: 'carreira',
    source: 'src/components/career/RemoteGlobalWork/RemoteGlobalWork.tsx',
    summary: 'Guia de trabalho remoto para o exterior: requisitos, plataformas e aspectos tributários.',
    data: 'remoteGlobalWorkData em src/data/careerExpanded.ts',
    Component: RemoteGlobalWork,
  },
  {
    id: 'salary-survey',
    name: 'SalarySurvey',
    category: 'carreira',
    source: 'src/components/career/SalarySurvey/SalarySurvey.tsx',
    summary: 'Pesquisa salarial de referência por nível, com link para a fonte.',
    data: 'careerSurveyData em src/data/careerExpanded.ts',
    Component: SalarySurvey,
  },
  {
    id: 'selection-trail',
    name: 'SelectionTrail',
    category: 'carreira',
    source: 'src/components/career/SelectionTrail/SelectionTrail.tsx',
    summary: 'Trilha do processo seletivo e rede de veteranos. Liga os dados de carreira ao SelectionJourneyTrail.',
    data: 'selectionJourneyData e veteransNetworkData em src/data/careerExpanded.ts',
    Component: SelectionTrail,
  },
];

const bsiTadsModule: ComponentDoc = {
  id: 'bsi-tads-module',
  name: 'BsiTadsModule',
  category: 'academico',
  sources: ['src/components/BsiTadsModule/BsiTadsModule.tsx'],
  blockType: 'component',
  summary: 'Módulo de orientação entre BSI e TADS com texto para o público da variante, InfoCard expansível e o TableBsiTads.',
  whenToUse: ['ingressantes para quem ainda vai escolher o curso; academico para quem já está matriculado.'],
  usedIn: findDomainComponentRoutes('BsiTadsModule'),
  props: [{ name: 'variant', type: "'ingressantes' | 'academico'", default: "'academico'", description: 'Público do texto de abertura.' }],
  examples: [
    {
      title: 'Playground',
      wide: true,
      values: { variant: 'academico' },
      controls: [{ kind: 'select', name: 'variant', label: 'Variante', options: ['academico', 'ingressantes'] }],
      render: (v) => <BsiTadsModule variant={v.variant as 'academico' | 'ingressantes'} />,
      jsx: (v) => `<BsiTadsModule variant="${v.variant}" />`,
      json: (v) => ({ type: 'component', name: 'BsiTadsModule', variant: v.variant }),
    },
  ],
};

const videoModal: ComponentDoc = {
  id: 'video-modal',
  name: 'VideoModal',
  category: 'academico',
  sources: ['src/components/OrganizationDirectory/VideoModal.tsx'],
  summary: 'Modal com vídeo do YouTube em modo sem cookies, foco preso no diálogo e retorno do foco ao fechar.',
  whenToUse: ['Usado pelo OrganizationDirectory para o vídeo de apresentação das entidades.'],
  props: [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Controla a exibição.' },
    { name: 'onClose', type: '() => void', required: true, description: 'Chamado ao fechar.' },
    { name: 'youtubeId', type: 'string', required: true, description: 'Id do vídeo.' },
    { name: 'title', type: 'string', required: true, description: 'Título do diálogo e do iframe.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { youtubeId: '', title: 'Apresentação da entidade' },
      controls: [
        { kind: 'text', name: 'youtubeId', label: 'Id do vídeo' },
        { kind: 'text', name: 'title', label: 'Título' },
      ],
      render: (v) => <VideoModalDemo youtubeId={(v.youtubeId as string).trim()} title={v.title as string} />,
      jsx: (v) => `<VideoModal\n  isOpen={open}\n  onClose={() => setOpen(false)}\n  youtubeId="${v.youtubeId || 'ID_DO_VIDEO'}"\n  title="${v.title}"\n/>`,
    },
  ],
  accessibility: ['Fecha com Esc, prende o foco no diálogo e devolve o foco ao botão de origem.'],
};

const selectionJourneyTrail: ComponentDoc = {
  id: 'selection-journey-trail',
  name: 'SelectionJourneyTrail',
  category: 'carreira',
  sources: ['src/components/SelectionJourneyTrail/SelectionJourneyTrail.tsx'],
  summary: 'Linha do tempo interativa das fases de um processo seletivo e rede de veteranos por empresa.',
  whenToUse: ['Recebe os dados por props: use quando quiser outra trilha além da do SelectionTrail.'],
  props: [
    { name: 'stages', type: 'SelectionStage[]', required: true, description: 'Fases em ordem cronológica.' },
    { name: 'veterans', type: 'VeteranProfile[]', required: true, description: 'Egressos e empresas.' },
  ],
  examples: [
    {
      title: 'Com os dados do portal',
      wide: true,
      render: () => <SelectionJourneyTrail stages={selectionJourneyData} veterans={veteransNetworkData} />,
      jsx: () => `import { selectionJourneyData, veteransNetworkData } from '@/data/careerExpanded';\n\n<SelectionJourneyTrail stages={selectionJourneyData} veterans={veteransNetworkData} />`,
    },
  ],
};

export const domainDocs: ComponentDoc[] = [
  bsiTadsModule,
  ...academicSpecs.map(domainDoc),
  videoModal,
  ...careerSpecs.map(domainDoc),
  selectionJourneyTrail,
];
