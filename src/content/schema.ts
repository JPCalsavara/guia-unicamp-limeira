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

// Acao com icone opcional antes do rotulo.
export interface ButtonAction extends LinkAction {
  icon?: IconKey;
}

export interface LabeledText {
  label: string;
  text: string;
}

// Destaque de uma secao. neutral serve para encaminhamentos, brand e accent
// para orientacoes, tip, warning e danger para avisos. A primeira acao e a
// principal. track registra a leitura como topico proprio na telemetria.
export interface CalloutBlock {
  type: 'callout';
  id?: string;
  tone?: 'neutral' | 'brand' | 'accent' | 'tip' | 'warning' | 'danger';
  icon?: IconKey;
  title: string;
  subtitle?: string;
  text?: string;
  items?: LabeledText[];
  actions?: LinkAction[];
  share?: ShareContent;
  track?: { topicId: string; topicTitle: string };
  spacing?: BlockSpacing;
  blocks?: ContentBlock[];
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

export type CardTone = 'brand' | 'accent' | 'highlight' | 'warning' | 'danger';

// Cartao de uma grade. Alem do titulo, todos os campos sao opcionais. text
// aceita um paragrafo ou uma lista de paragrafos, com destaque em **texto**.
// steps e uma lista rotulada, points uma lista simples e detail um trecho
// que o leitor expande.
export interface CardItem {
  id?: string;
  icon?: IconKey;
  tone?: CardTone;
  badge?: { label: string; tone?: CardTone | 'neutral' };
  title: string;
  meta?: string;
  text?: string | string[];
  steps?: LabeledText[];
  ordered?: boolean;
  points?: string[];
  tags?: string[];
  detail?: { label: string; text: string };
  actions?: ButtonAction[];
  fullWidth?: boolean;
}

// Conjuntos de src/data que alimentam grades de cartoes. labels traz os
// rotulos exibidos antes de cada campo.
export type CardDataset =
  | { dataset: 'postgraduatePrograms'; labels: { researchLines: string; admission: string } }
  | { dataset: 'scholarshipTypes'; labels: { prefix: string; duration: string; requirements: string } };

// Grade de cartoes com itens do conteudo ou de um conjunto de src/data. Sem
// columns, a grade usa uma, duas ou tres colunas conforme a quantidade de
// itens.
export interface CardsBlock {
  type: 'cards';
  id?: string;
  columns?: 1 | 2 | 3;
  headingLevel?: 'h3' | 'h4';
  spacing?: BlockSpacing;
  items?: CardItem[];
  source?: CardDataset;
}

// Agrupa blocos sob uma ancora. card envolve em caixa, divided abre com uma
// divisoria e plain nao desenha moldura. O cabecalho, com icone, subtitulo,
// etiquetas e acoes opcionais, aparece quando ha titulo.
export interface PanelBlock {
  type: 'panel';
  id?: string;
  variant?: 'card' | 'divided' | 'plain';
  headingLevel?: 'h2' | 'h3';
  icon?: IconKey;
  title?: string;
  subtitle?: string;
  tags?: { label: string; tone: 'brand' | 'accent' | 'warning' }[];
  actions?: ButtonAction[];
  spacing?: BlockSpacing;
  blocks: ContentBlock[];
}

// Titulo interno de uma secao. level 2 abre uma secao sem cartao, 3 e o
// padrao e 4 marca um subtopico menor. divider separa o titulo com uma borda.
export interface HeadingBlock {
  type: 'heading';
  id?: string;
  level?: 2 | 3 | 4;
  icon?: IconKey;
  title: string;
  subtitle?: string;
  divider?: boolean;
  spacing?: BlockSpacing;
}

// Paragrafo corrido. Aceita destaque com **texto**. A variante lead usa a
// tipografia maior de abertura de secao.
export interface ParagraphBlock {
  type: 'paragraph';
  variant?: 'lead';
  text: string;
  spacing?: BlockSpacing;
}

export interface ShareContent {
  title: string;
  sectionId: string;
  message: string;
}

export type StepDataset = 'internshipProcedures' | 'tccProcedures' | 'pifGuidelines' | 'graduationCeremony';

// Etapas, fases ou periodos em sequencia. Os itens vem do conteudo ou de um
// conjunto de procedimentos de src/data indicado em source. Sem selo, o
// marcador e o numero da etapa.
export interface StepsBlock {
  type: 'steps';
  id?: string;
  headingLevel?: 'h3' | 'h4';
  items?: { id?: string; badge?: string; title: string; text: string; detail?: string }[];
  source?: { dataset: StepDataset; badgePrefix: string };
}

export interface ImageContent {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// Imagens com legenda. Um item ocupa a largura toda; varios formam uma grade.
// caption e a legenda curta; tag, title e description descrevem um local.
export interface MediaBlock {
  type: 'media';
  items: {
    image: ImageContent;
    caption?: string;
    tag?: string;
    title?: string;
    description?: string;
  }[];
}

export type TableTone = 'brand' | 'accent' | 'success' | 'danger' | 'warning';

export interface TableColumn {
  label: string;
  tone?: TableTone;
}

// Celula com texto, etiqueta e nota opcionais.
export interface TableCell {
  text?: string;
  pill?: { label: string; tone: TableTone };
  note?: string;
}

// header vira o cabecalho da linha na primeira coluna.
export interface TableRow {
  header?: string;
  cells: TableCell[];
}

// Conjuntos de src/data que alimentam tabelas.
export type TableDataset =
  | { dataset: 'padComparison'; pills: [string, string] }
  | { dataset: 'internshipVsTrainee' }
  | { dataset: 'marketVsResearch' };

// Tabela com linhas do conteudo ou de um conjunto de src/data.
export interface TableBlock {
  type: 'table';
  id?: string;
  ariaLabel?: string;
  columns: TableColumn[];
  rows?: TableRow[];
  source?: TableDataset;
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

// Links para fontes e documentos oficiais. meta mostra o endereco resumido.
export interface LinksBlock {
  type: 'links';
  items: { href: string; title: string; description?: string; meta?: string }[];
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
  | CalloutBlock
  | PromptAutomationBlock
  | ShareWhatsAppBlock
  | CardsBlock
  | PanelBlock
  | HeadingBlock
  | ParagraphBlock
  | StepsBlock
  | TableBlock
  | MediaBlock
  | CopyTemplateBlock
  | LinksBlock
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
