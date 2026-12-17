// Contrato de conteudo do Guia.
// Todo texto exibido pelas paginas migradas vem de documentos que seguem
// estes tipos. Os componentes recebem conteudo por props e nao declaram texto.
import type { IconKey } from './icons';

export interface PageHeaderContent {
  badge: { icon: IconKey; label: string };
  title: string;
  description: string;
}

export interface LinkAction {
  label: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

// Blocos de conteudo renderizados dentro de uma secao.
export interface TextCardGridBlock {
  type: 'textCardGrid';
  items: { title: string; text: string }[];
}

export interface MethodCardsBlock {
  type: 'methodCards';
  items: {
    icon: IconKey;
    title: string;
    intro: string;
    ordered: boolean;
    steps: { label: string; text: string }[];
  }[];
}

export interface ComparisonTableBlock {
  type: 'comparisonTable';
  ariaLabel: string;
  negativeLabel: string;
  positiveLabel: string;
  rows: { negative: string; positive: string }[];
}

export interface ChannelCardsBlock {
  type: 'channelCards';
  items: {
    badge: string;
    title: string;
    description: string;
    action: LinkAction;
  }[];
}

// Acao exibida como botao. O icone opcional aparece antes do rotulo.
export interface ButtonAction extends LinkAction {
  icon?: IconKey;
  tone?: 'accent';
}

export interface LabeledText {
  label: string;
  text: string;
}

export interface GalleryBlock {
  type: 'gallery';
  items: {
    image: { src: string; alt: string; width: number; height: number };
    tag: string;
    title: string;
    description: string;
  }[];
}

export interface LeadTextBlock {
  type: 'leadText';
  text: string;
}

export type FeatureTone = 'brand' | 'accent' | 'purple' | 'amber';

export interface FeatureCardsBlock {
  type: 'featureCards';
  items: {
    id?: string;
    icon: IconKey;
    tone: FeatureTone;
    badge: string;
    title: string;
    description: string;
  }[];
}

export interface ActionCardsBlock {
  type: 'actionCards';
  items: {
    badge: string;
    title: string;
    description: string;
    action: ButtonAction;
  }[];
}

export interface InfoCardsBlock {
  type: 'infoCards';
  items: {
    badge?: { label: string; tone: 'danger' | 'accent' | 'brand' };
    title: string;
    text: string;
    steps?: LabeledText[];
    link?: LinkAction;
    actions?: ButtonAction[];
    // Cartoes de referencia exibidos ao final do cartao principal
    related?: { title: string; description: string; action: LinkAction }[];
  }[];
}

export interface NumberedListBlock {
  type: 'numberedList';
  id?: string;
  title: string;
  subtitle: string;
  items: { title: string; text: string }[];
}

export interface LinkCardsBlock {
  type: 'linkCards';
  items: {
    id?: string;
    icon: IconKey;
    title: string;
    description: string;
    links: LinkAction[];
  }[];
}

export interface HousingCardsBlock {
  type: 'housingCards';
  items: {
    badge: { label: string; tone: 'indigo' | 'amber' | 'brand' | 'accent' };
    title: string;
    price: { value: string; note: string };
    points: { kind: 'location' | 'pros' | 'cons'; label: string; text: string }[];
  }[];
}

export interface CalloutBlock {
  type: 'callout';
  tone: 'brand' | 'accent';
  title: string;
  items: LabeledText[];
}

export interface PlaceCardsBlock {
  type: 'placeCards';
  items: {
    tag: string;
    title: string;
    address: string;
    text: string;
    facts: { icon: IconKey; label: string; text: string }[];
  }[];
}

export interface ListCardsBlock {
  type: 'listCards';
  id?: string;
  items: { title: string; description: string; points: string[] }[];
}

export interface NoteCardsBlock {
  type: 'noteCards';
  items: { title: string; text: string }[];
}

export interface DirectoryCardsBlock {
  type: 'directoryCards';
  items: { title: string; description: string; action: LinkAction }[];
}

export interface RuleCardsBlock {
  type: 'ruleCards';
  id?: string;
  items: {
    id?: string;
    tag?: { label: string; tone: 'brand' | 'accent' | 'neutral' };
    title: string;
    text: string;
  }[];
}

// Caixa de encaminhamento com titulo, descricao e botoes. Com icone, vira
// um cartao de download com uma unica acao.
export interface LinkPanelBlock {
  type: 'linkPanel';
  icon?: IconKey;
  title: string;
  description: string;
  actions: LinkAction[];
}

export interface FigureBlock {
  type: 'figure';
  image: { src: string; alt: string; width: number; height: number };
  caption: string;
}

export interface AlertBlock {
  type: 'alert';
  tone: 'warning' | 'tip' | 'danger';
  icon: IconKey;
  title: string;
  text: string;
}

export interface SubheadingBlock {
  type: 'subheading';
  id?: string;
  icon: IconKey;
  title: string;
  description: string;
}

export interface ExpandableCardsBlock {
  type: 'expandableCards';
  id?: string;
  headingLevel?: 'h3' | 'h4';
  items: { title: string; body: string; detail: string; detailLabel: string }[];
}

// Passo a passo com botao que copia um prompt de src/data/prompts.
// Paragrafos aceitam destaque com **texto**.
export interface PromptAutomationBlock {
  type: 'promptAutomation';
  id?: string;
  icon: IconKey;
  title: string;
  subtitle: string;
  paragraphs: string[];
  stepsTitle: string;
  steps: LabeledText[];
  prompt: 'geminiSyllabusPrompt';
  copy: { label: string; copiedLabel: string; ariaLabel: string };
  actions: LinkAction[];
}

export interface ShareWhatsAppBlock {
  type: 'shareWhatsApp';
  title: string;
  sectionId: string;
  message: string;
}

// Espacamento externo opcional de um bloco, em rem, para preservar o ritmo
// vertical das paginas migradas.
export type RemValue = `${number}rem`;
export interface BlockSpacing {
  top?: RemValue;
  bottom?: RemValue;
}

// Bloco com secao rastreada: a acao e registrada na telemetria do topico.
export type TrackedAction = string;

export type ToneKey = 'brand' | 'accent' | 'purple' | 'amber';

export interface CardBlock {
  type: 'card';
  id?: string;
  icon?: IconKey;
  title: string;
  subtitle?: string;
  spacing?: BlockSpacing;
  blocks: ContentBlock[];
}

// Agrupa blocos sob uma ancora. O modo divided abre o grupo com borda,
// titulo e descricao.
export interface GroupBlock {
  type: 'group';
  id?: string;
  variant?: 'plain' | 'divided';
  title?: string;
  description?: string;
  spacing?: BlockSpacing;
  blocks: ContentBlock[];
}

export interface SectionHeadingBlock {
  type: 'sectionHeading';
  id?: string;
  variant?: 'category' | 'minor';
  icon?: IconKey;
  title: string;
  spacing?: BlockSpacing;
}

export interface SubsectionHeaderBlock {
  type: 'subsectionHeader';
  icon: IconKey;
  title: string;
  subtitle: string;
}

// Paragrafo corrido. Aceita destaque com **texto**.
export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
  spacing?: BlockSpacing;
}

export interface HighlightCardsBlock {
  type: 'highlightCards';
  id?: string;
  headingLevel?: 'h3' | 'h4';
  spacing?: BlockSpacing;
  items: {
    id?: string;
    tone?: ToneKey;
    icon?: IconKey;
    title: string;
    text: string;
    fullWidth?: boolean;
  }[];
}

export interface LinkBannerBlock {
  type: 'linkBanner';
  title: string;
  description: string;
  action: LinkAction;
  spacing?: BlockSpacing;
}

export interface StepGuideBlock {
  type: 'stepGuide';
  id?: string;
  icon: IconKey;
  title: string;
  subtitle: string;
  text: string;
  steps: { title: string; text: string }[];
  actions: LinkAction[];
}

export interface ShareContent {
  title: string;
  sectionId: string;
  message: string;
}

export interface AlertCardBlock {
  type: 'alertCard';
  id?: string;
  icon: IconKey;
  title: string;
  subtitle: string;
  text: string;
  share?: ShareContent;
  // Registra a leitura do alerta como topico proprio na telemetria
  track?: { topicId: string; topicTitle: string };
}

export interface ResourceCardsBlock {
  type: 'resourceCards';
  items: {
    href?: string;
    icon: 'youtube' | 'lightbulb';
    badge: string;
    badgeTone?: 'accent' | 'purple';
    title: string;
    description: string;
    linkLabel?: string;
    note?: string;
  }[];
}

export type StepDataset = 'internshipProcedures' | 'tccProcedures' | 'pifGuidelines' | 'graduationCeremony';

export interface StepCardsBlock {
  type: 'stepCards';
  source: StepDataset;
  badgePrefix: string;
}

export interface ReferenceLinksBlock {
  type: 'referenceLinks';
  items: { href: string; title: string; description: string; meta: string }[];
}

export interface TableCell {
  pill?: { label: string; tone: 'brand' | 'accent' };
  text: string;
}

export interface DataTableBlock {
  type: 'dataTable';
  ariaLabel: string;
  columns: { label: string; tone?: 'brand' | 'accent' }[];
  // Linhas declaradas no conteudo ou lidas de um conjunto de src/data
  rows?: { header: string; cells: TableCell[] }[];
  source?: { dataset: 'padComparison'; pills: [string, string] };
}

export interface MatrixTableBlock {
  type: 'matrixTable';
  id?: string;
  columns: string[];
  rows: {
    name: string;
    duration: string;
    compatibility: { tag: string; tone: 'allowed' | 'forbidden' | 'flexible'; note: string };
    details: string;
  }[];
}

export interface CopyTemplateBlock {
  type: 'copyTemplate';
  id?: string;
  title: string;
  buttonTitle: string;
  copyLabel: string;
  copiedLabel: string;
  template: string;
  trackAction?: TrackedAction;
  share?: ShareContent;
  spacing?: BlockSpacing;
}

export interface TimelineCardsBlock {
  type: 'timelineCards';
  id?: string;
  items: { badge: string; title: string; text: string }[];
}

export interface NumberedStepsBlock {
  type: 'numberedSteps';
  items: { title: string; text: string }[];
}

export interface DocumentCardsBlock {
  type: 'documentCards';
  items: { href: string; badge: string; title: string; description: string; actionLabel: string }[];
}

export interface StrategyPanelBlock {
  type: 'strategyPanel';
  icon: IconKey;
  title: string;
  subtitle: string;
  points: { title: string; text: string }[];
}

export interface PhaseCardsBlock {
  type: 'phaseCards';
  items: { badge: string; title: string; text: string }[];
}

export interface CaseStudyBlock {
  type: 'caseStudy';
  id?: string;
  icon: IconKey;
  title: string;
  tags: { label: string; tone: 'brand' | 'accent' | 'amber' }[];
  blocks: ContentBlock[];
}

export interface DocLinksBlock {
  type: 'docLinks';
  items: { href: string; title: string; description: string }[];
}

export interface ProgramCardsBlock {
  type: 'programCards';
  source: 'postgraduatePrograms';
  labels: { researchLines: string; admission: string };
}

export interface ScholarshipCardsBlock {
  type: 'scholarshipCards';
  source: 'scholarshipTypes';
  labels: { prefix: string; duration: string; requirements: string };
}

// Blocos da familia visual de carreira.
export interface PeriodTimelineBlock {
  type: 'periodTimeline';
  id?: string;
  headingLevel?: 'h3' | 'h4';
  items: { id?: string; badge: string; title: string; text: string }[];
}

// Vitrine com titulo e descricao que agrupa grades de cartoes.
export interface ShowcaseBlock {
  type: 'showcase';
  id?: string;
  title: string;
  description: string;
  spacing?: BlockSpacing;
  blocks: ContentBlock[];
}

export interface FairCardsBlock {
  type: 'fairCards';
  items: { badge: string; title: string; text: string; action: LinkAction }[];
}

export interface IntakeCardsBlock {
  type: 'intakeCards';
  items: {
    frequency: { label: string; tone: 'brand' | 'purple' | 'accent' | 'amber' | 'cyan' };
    title: string;
    text: string;
    action: LinkAction;
  }[];
}

export interface SkillAction extends LinkAction {
  icon?: IconKey;
  trailingIcon?: IconKey;
  tone?: 'accent' | 'purple' | 'aws';
}

export interface SkillCardsBlock {
  type: 'skillCards';
  columns?: 1;
  spacing?: BlockSpacing;
  items: {
    id?: string;
    icon?: { key: IconKey; tone: ToneKey };
    badge?: { label: string; tone?: Exclude<ToneKey, 'brand'> };
    highlight?: 'aws';
    title: string;
    // Paragrafos do texto, separados por uma linha em branco
    paragraphs: string[];
    tags?: string[];
    actions?: SkillAction[];
  }[];
}

export interface ChallengePanelBlock {
  type: 'challengePanel';
  id?: string;
  icon: IconKey;
  title: string;
  subtitle: string;
  action: LinkAction;
  items: { title: string; text: string }[];
  linksLabel: string;
  links: LinkAction[];
}

export interface SectionLeadBlock {
  type: 'sectionLead';
  icon: IconKey;
  title: string;
  subtitle: string;
}

// Cartao com acao no cabecalho e blocos proprios.
export interface ActionCardBlock {
  type: 'actionCard';
  id?: string;
  icon: IconKey;
  title: string;
  subtitle: string;
  tone: 'video' | 'roadmap';
  action: LinkAction & { icon: IconKey };
  blocks: ContentBlock[];
}

export interface PitchPanelsBlock {
  type: 'pitchPanels';
  items: {
    id?: string;
    icon: IconKey;
    tone: 'brand' | 'accent';
    title: string;
    steps?: LabeledText[];
    bullets?: LabeledText[];
  }[];
}

export interface PresenceCardsBlock {
  type: 'presenceCards';
  items: { icon: 'linkedin' | 'github'; title: string; points: string[] }[];
}

export interface VideoCardsBlock {
  type: 'videoCards';
  id?: string;
  items: { badge: string; title: string; text: string; action: LinkAction }[];
}

export interface CompanySectorsBlock {
  type: 'companySectors';
  items: {
    id?: string;
    icon: IconKey;
    title: string;
    subtitle: string;
    companies: {
      name: string;
      mode: { label: string; tone: 'remote' | 'hybrid' | 'onsite' | 'flexible' };
      text: string;
    }[];
  }[];
}

export interface TipsCalloutBlock {
  type: 'tipsCallout';
  title: string;
  items: LabeledText[];
}

export interface CloudCardsBlock {
  type: 'cloudCards';
  items: { title: string; text: string }[];
}

// Destaque com cabecalho, acao, texto e blocos proprios.
export interface PanelCalloutBlock {
  type: 'panelCallout';
  title: string;
  subtitle: string;
  action: LinkAction;
  text: string;
  spacing?: BlockSpacing;
  blocks: ContentBlock[];
}

export interface RoadmapCardsBlock {
  type: 'roadmapCards';
  iconSize?: 12 | 14;
  spacing?: BlockSpacing;
  items: { id?: string; badge: string; title: string; text: string; action: LinkAction }[];
}

export interface CreatorCardsBlock {
  type: 'creatorCards';
  id?: string;
  title: string;
  items: { badge: string; title: string; text: string; action: LinkAction }[];
}

// Paragrafo de abertura. lead usa a tipografia de introducao, body a de texto.
export interface LeadParagraphBlock {
  type: 'leadParagraph';
  variant: 'lead' | 'body';
  text: string;
  spacing?: BlockSpacing;
}

export interface MinorHeadingBlock {
  type: 'minorHeading';
  variant: 'compact' | 'wide';
  title: string;
  subtitle?: string;
  subtitleSpacing?: RemValue;
}

export type ComparisonDataset = 'internshipVsTrainee' | 'marketVsResearch';

export interface ComparisonMatrixBlock {
  type: 'comparisonMatrix';
  source: ComparisonDataset;
  columns: string[];
}

// Componente de dominio que traz o proprio conteudo de src/data.
export type DomainComponentBlock =
  | {
      type: 'component';
      name:
        | 'PromptBox'
        | 'OrganizationDirectory'
        | 'PartnerShowcase'
        | 'MapMoradia'
        | 'CurriculumGrids'
        | 'AcademicCalendar'
        | 'ChecklistFormatura'
        | 'LatexCodeBlock'
        | 'HackathonPrograms'
        | 'CompanyShowcase'
        | 'CareerProjects'
        | 'SalarySurvey'
        | 'RemoteGlobalWork'
        | 'BsiTadsCoordination'
        | 'AiMarket'
        | 'CareerYMatrix'
        | 'SelectionTrail';
    }
  | { type: 'component'; name: 'BsiTadsModule'; variant: 'academico' | 'ingressantes' };

export type ContentBlock =
  | TextCardGridBlock
  | MethodCardsBlock
  | ComparisonTableBlock
  | ChannelCardsBlock
  | GalleryBlock
  | LeadTextBlock
  | FeatureCardsBlock
  | ActionCardsBlock
  | InfoCardsBlock
  | NumberedListBlock
  | LinkCardsBlock
  | HousingCardsBlock
  | CalloutBlock
  | PlaceCardsBlock
  | ListCardsBlock
  | NoteCardsBlock
  | DirectoryCardsBlock
  | RuleCardsBlock
  | LinkPanelBlock
  | FigureBlock
  | AlertBlock
  | SubheadingBlock
  | ExpandableCardsBlock
  | PromptAutomationBlock
  | ShareWhatsAppBlock
  | CardBlock
  | GroupBlock
  | SectionHeadingBlock
  | SubsectionHeaderBlock
  | ParagraphBlock
  | HighlightCardsBlock
  | LinkBannerBlock
  | StepGuideBlock
  | AlertCardBlock
  | ResourceCardsBlock
  | StepCardsBlock
  | ReferenceLinksBlock
  | DataTableBlock
  | MatrixTableBlock
  | CopyTemplateBlock
  | TimelineCardsBlock
  | NumberedStepsBlock
  | DocumentCardsBlock
  | StrategyPanelBlock
  | PhaseCardsBlock
  | CaseStudyBlock
  | DocLinksBlock
  | ProgramCardsBlock
  | ScholarshipCardsBlock
  | PeriodTimelineBlock
  | ShowcaseBlock
  | FairCardsBlock
  | IntakeCardsBlock
  | SkillCardsBlock
  | ChallengePanelBlock
  | SectionLeadBlock
  | ActionCardBlock
  | PitchPanelsBlock
  | PresenceCardsBlock
  | VideoCardsBlock
  | CompanySectorsBlock
  | TipsCalloutBlock
  | CloudCardsBlock
  | PanelCalloutBlock
  | RoadmapCardsBlock
  | CreatorCardsBlock
  | LeadParagraphBlock
  | MinorHeadingBlock
  | ComparisonMatrixBlock
  | DomainComponentBlock;

export interface ContentSectionData {
  id: string;
  // card envolve a secao em um cartao; intro exibe o titulo sem cartao;
  // none renderiza apenas os blocos
  frame: 'card' | 'intro' | 'none';
  icon?: IconKey;
  title?: string;
  subtitle?: string;
  // Etapa da jornada em que a secao e prioritaria, com o rotulo exibido
  stage?: { key: JourneyStageKey; label: string };
  // Mede leitura e interacoes da secao na telemetria de topicos
  track?: { topicId: string; topicTitle: string };
  blocks: ContentBlock[];
}

export type JourneyStageKey = 'calouro' | 'meio' | 'formando';

export interface GuidePageContent {
  slug: string;
  header: PageHeaderContent;
  sidebarTitle?: string;
  // Rotulos usados quando a pagina organiza as secoes pela etapa da jornada
  journey?: {
    highlightPrefix: string;
    secondaryTitle: string;
    secondarySubtitle: string;
    // Ordem das secoes quando uma etapa esta selecionada; padrao e a do documento
    order?: string[];
  };
  sections: ContentSectionData[];
}

// Ajuste de um curso sobre a pagina base. Tudo que o curso nao declara vem do
// conteudo base, que e o fallback de todos os cursos.
export interface GuidePageOverride {
  header?: Partial<PageHeaderContent>;
  sidebarTitle?: string;
  // Secoes substituidas por id; um id que nao existe na base e acrescentado ao fim
  sections?: ContentSectionData[];
  // Ids de secoes da base que nao se aplicam ao curso
  hiddenSections?: string[];
}

// Pagina inicial: composicao propria, com todo o texto no documento.
export interface HomePageContent {
  slug: 'home';
  hero: {
    badge: { icon: IconKey; label: string };
    title: string;
    description: string;
    actions: (LinkAction & { icon: IconKey; variant: 'primary' | 'secondary' | 'tertiary' })[];
    scroll: { label: string; ariaLabel: string };
  };
  campusHighlight: {
    image: { src: string; alt: string; width: number; height: number };
    badge: string;
    title: string;
    text: string;
    link: LinkAction;
  };
  guide: {
    id: string;
    badge: { icon: IconKey; label: string };
    title: string;
    subtitle: string;
    // A acao search abre a busca, status apenas informa e link navega
    resources: {
      icon: IconKey;
      title: string;
      text: string;
      action: { kind: 'search' | 'status' | 'link'; label: string; href?: string; ariaLabel?: string };
    }[];
    stageFilter: {
      title: string;
      subtitle: string;
      tabsAriaLabel: string;
      topicActionLabel: string;
      tracks: Record<
        JourneyStageKey,
        {
          label: string;
          description: string;
          cta: LinkAction;
          topics: { tag: string; title: string; text: string; href: string }[];
        }
      >;
    };
  };
  manifesto: { icon: IconKey; title: string; text: string };
  pillars: {
    title: string;
    subtitle: string;
    linkLabel: string;
    items: { id: string; icon: IconKey; badge: string; tone: 'blue' | 'emerald'; title: string; subtitle: string; description: string; href: string }[];
  };
  quickAccess: {
    icon: IconKey;
    title: string;
    subtitle: string;
    items: { href: string; title: string; description: string }[];
    allLinks: LinkAction;
  };
}

// Indice das paginas de curso em /cursos.
export interface CoursesIndexContent {
  header: PageHeaderContent;
  selectedLabel: string;
  openLabel: string;
  // {campus} e trocado pelo nome da unidade
  listAriaLabel: string;
}
