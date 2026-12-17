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

// Componente de dominio que traz o proprio conteudo de src/data.
export interface DomainComponentBlock {
  type: 'component';
  name: 'PromptBox' | 'OrganizationDirectory' | 'PartnerShowcase' | 'MapMoradia';
}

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
  | DomainComponentBlock;

export interface ContentSectionData {
  id: string;
  // card envolve a secao em um cartao; intro exibe o titulo sem cartao;
  // none renderiza apenas os blocos
  frame: 'card' | 'intro' | 'none';
  icon?: IconKey;
  title?: string;
  subtitle?: string;
  blocks: ContentBlock[];
}

export interface GuidePageContent {
  slug: string;
  header: PageHeaderContent;
  sidebarTitle: string;
  sections: ContentSectionData[];
}
