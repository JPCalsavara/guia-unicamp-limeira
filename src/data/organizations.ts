import content from '@/content/data/organizations.json';

export interface Organization {
  id: string;
  name: string;
  category: 'empresa_junior' | 'ligas' | 'extensao' | 'centro_academico' | 'atletica' | 'republica';
  categoryLabel: string;
  description: string;
  instagramHandle?: string;
  instagramUrl?: string;
  websiteUrl?: string;
  linkedinUrl?: string;
  youtubeId?: string;
  recruitmentUrl?: string;
  recruitmentPeriod?: string;
}

export const organizationsData: Organization[] = content.organizationsData as Organization[];
