import content from '@/content/data/faq.json';

export interface FaqItem {
  id: string;
  category: 'matricula' | 'academico' | 'campus' | 'carreira' | 'moradia';
  categoryLabel: string;
  question: string;
  answer: string[];
  keywords: string[];
  links?: Array<{
    label: string;
    url: string;
    external?: boolean;
  }>;
}

export const faqCategories = content.faqCategories;

export const faqData: FaqItem[] = content.faqData as FaqItem[];
