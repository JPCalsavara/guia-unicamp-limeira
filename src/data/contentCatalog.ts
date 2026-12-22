import type { TopicItem } from '../components/DocSidebar/DocSidebar';
import content from '@/content/data/contentCatalog.json';
import type { IconKey } from '@/content/icons';

export type SearchCategory =
  | 'academico'
  | 'campus'
  | 'carreira'
  | 'estudos-ia'
  | 'links'
  | 'duvidas'
  | 'estatisticas';

export type JourneyStage = 'calouro' | 'meio' | 'formando';

export interface CatalogSubTopic {
  id: string;
  title: string;
  summary: string;
  keywords?: string[];
}

export interface CatalogTopic {
  id: string;
  title: string;
  keywords?: string[];
  subtopics: CatalogSubTopic[];
}

export interface CatalogSection {
  id: string;
  category: SearchCategory;
  label: string;
  href: string;
  page: string;
  basePath: string;
  topics: CatalogTopic[];
}

export interface HeaderSubTopic {
  id: string;
  title: string;
  href: string;
  tag: string;
  recommendedStages?: JourneyStage[];
}

export interface HeaderNavSection {
  id: string;
  label: string;
  icon: IconKey;
  href: string;
  description: string;
  topics: HeaderSubTopic[];
}

export const contentCatalog: CatalogSection[] = content.contentCatalog as CatalogSection[];

export const headerNavSections: HeaderNavSection[] = content.headerNavSections as HeaderNavSection[];

export function getPageTopics(sectionId: string): TopicItem[] {
  const section = contentCatalog.find((s) => s.id === sectionId);
  if (!section) return [];
  return section.topics.map((topic) => ({
    id: topic.id,
    title: topic.title,
    subtopics: topic.subtopics.map((sub) => ({ id: sub.id, title: sub.title })),
  }));
}

export function getHeaderNavSections(): HeaderNavSection[] {
  return headerNavSections;
}
