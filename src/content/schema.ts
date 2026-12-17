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

// Componente de dominio que traz o proprio conteudo de src/data.
export interface DomainComponentBlock {
  type: 'component';
  name: 'PromptBox';
}

export type ContentBlock =
  | TextCardGridBlock
  | MethodCardsBlock
  | ComparisonTableBlock
  | ChannelCardsBlock
  | DomainComponentBlock;

export interface ContentSectionData {
  id: string;
  // card envolve a secao em um cartao; none renderiza apenas os blocos
  frame: 'card' | 'none';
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
