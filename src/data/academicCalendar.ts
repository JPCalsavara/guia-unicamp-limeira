import content from '@/content/data/academicCalendar.json';

export type MilestoneCategory = 'matricula' | 'aulas' | 'trancamento' | 'avaliacoes' | 'conclusao';

export interface AcademicMilestone {
  id: string;
  category: MilestoneCategory;
  categoryLabel: string;
  title: string;
  description: string;
  typicalPeriod: string;
  actionGuidance: string;
  criticalRisk: string;
  officialUrl: string;
}

export interface CanonicalResource {
  id: string;
  title: string;
  description: string;
  url: string;
}

export const canonicalAcademicResources: CanonicalResource[] = content.canonicalAcademicResources as CanonicalResource[];

export const academicMilestonesData: AcademicMilestone[] = content.academicMilestonesData as AcademicMilestone[];
