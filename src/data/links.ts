import { careerVideosData, careerSurveyData } from './careerExpanded';
import { fillTemplate } from '@/content/template';
import content from '@/content/data/links.json';
export type LinkCategory =
  | 'alimentacao'
  | 'transporte'
  | 'matricula'
  | 'aulas'
  | 'intercambio'
  | 'iniciacao-cientifica'
  | 'permanencia'
  | 'organizacoes'
  | 'carreira-tecnologia';

export interface LinkCategoryInfo {
  id: LinkCategory;
  label: string;
  filterLabel: string;
  subtitle: string;
}

// Categorias na ordem de exibicao, com nome, nome curto do filtro e subtitulo.
export const linkCategories = content.categories as LinkCategoryInfo[];

export interface ResourceLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: LinkCategory;
  badge?: string;
}

// Links do diretorio, seguidos da pesquisa salarial e dos videos de carreira,
// que reaproveitam os dados de src/content/data/careerExpanded.json.
export const linksData: ResourceLink[] = [
  ...(content.linksData as ResourceLink[]),
  {
    id: careerSurveyData.id,
    title: careerSurveyData.title,
    description: fillTemplate(content.careerSurveyLink.description, { fonte: careerSurveyData.source }),
    url: careerSurveyData.url,
    category: content.careerSurveyLink.category as LinkCategory,
    badge: content.careerSurveyLink.badge,
  },
  ...careerVideosData.map((video) => ({
    id: `video-${video.id}`,
    title: video.title,
    description: fillTemplate(content.careerVideoLink.description, { tema: video.topic, canal: video.channel }),
    url: video.url,
    category: content.careerVideoLink.category as LinkCategory,
    badge: content.careerVideoLink.badge,
  })),
];
