import content from '@/content/data/mural.json';

export interface MuralComment {
  id: string;
  autor?: string;
  conteudo: string;
  timestamp: string;
}

export interface MuralAnswer {
  id: string;
  conteudo: string;
  timestamp: string;
  isOfficial: boolean;
  authorRole: string;
}

export interface MuralQuestion {
  id: string;
  titulo: string;
  descricao: string;
  autor?: string;
  category: 'matricula' | 'academico' | 'campus' | 'carreira' | 'moradia';
  categoryLabel: string;
  upvotes: number;
  createdAt: string;
  officialAnswer?: MuralAnswer;
  comments: MuralComment[];
}

export const muralCategories = content.muralCategories;

export const muralSortOptions = content.muralSortOptions;

export const muralSeedData: MuralQuestion[] = content.muralSeedData as MuralQuestion[];
