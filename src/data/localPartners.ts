import content from '@/content/data/localPartners.json';

export type LocalPartnerCategory = 'restaurante' | 'imobiliaria' | 'pensionato';

export interface LocalPartner {
  id: string;
  name: string;
  category: LocalPartnerCategory;
  categoryLabel: string;
  description: string;
  studentBenefit: string;
  referenceAddress: string;
  officialUrl: string;
  verified: boolean;
}

export const localPartnersData: LocalPartner[] = content.localPartnersData as LocalPartner[];
