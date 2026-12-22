import content from '@/content/data/academic.json';

export interface CourseComparison {
  criterion: string;
  bsi: string;
  tads: string;
}

export const courseComparisonData: CourseComparison[] = content.courseComparisonData as CourseComparison[];

export interface GraduationCheckItem {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export const graduationChecklistData: GraduationCheckItem[] = content.graduationChecklistData as GraduationCheckItem[];

export interface PadComparison {
  criterion: string;
  withScholarship: string;
  withoutScholarship: string;
}

export const padComparisonData: PadComparison[] = content.padComparisonData as PadComparison[];

export interface CourseSubject {
  code: string;
  name: string;
  credits: number;
  type: 'obrigatoria' | 'eletiva' | 'extensao' | 'pratica';
  note?: string;
  catalogUrl?: string;
}

export interface SemesterCurriculum {
  semesterNumber: number;
  semesterLabel: string;
  totalCredits: number;
  subjects: CourseSubject[];
}

// Matriz Curricular Completa de BSI: 204 créditos distribuídos em 8 semestres
export const bsiCurriculumData: SemesterCurriculum[] = content.bsiCurriculumData as SemesterCurriculum[];

// Matriz Curricular Atualizada de TADS Projeto Pedagógico 2026: 6 semestres no turno noturno
export const tadsCurriculumData: SemesterCurriculum[] = content.tadsCurriculumData as SemesterCurriculum[];

// Procedimentos Oficiais de Estágio na FT Unicamp
export interface InternshipStep {
  stepNumber: number;
  title: string;
  description: string;
  detail: string;
}

export const ftInternshipProceduresData: InternshipStep[] = content.ftInternshipProceduresData as InternshipStep[];

// Procedimentos Oficiais de TCC na FT Unicamp
export interface TccStep {
  stepNumber: number;
  title: string;
  description: string;
  detail: string;
}

export const ftTccProceduresData: TccStep[] = content.ftTccProceduresData as TccStep[];

// Diretrizes do Programa Integrado de Formação PIF
export interface PifGuideline {
  stepNumber: number;
  title: string;
  description: string;
  detail: string;
}

export const pifGuidelinesData: PifGuideline[] = content.pifGuidelinesData as PifGuideline[];

// Procedimentos da Cerimônia de Formatura e Colação de Grau
export interface GraduationCeremonyStep {
  stepNumber: number;
  title: string;
  category: 'oficial' | 'gabinete' | 'digital' | 'comissao';
  description: string;
  detail: string;
}

export const ftGraduationCeremonyData: GraduationCeremonyStep[] = content.ftGraduationCeremonyData as GraduationCeremonyStep[];

export interface PostgraduateProgram {
  id: string;
  name: string;
  degree: string;
  unit: string;
  description: string;
  researchLines: string[];
  selectionProcess: string;
}

export const postgraduateProgramsData: PostgraduateProgram[] = content.postgraduateProgramsData as PostgraduateProgram[];

export interface ScholarshipInfo {
  agency: string;
  fullName: string;
  monthlyValue: string;
  duration: string;
  requirements: string;
}

export const scholarshipTypesData: ScholarshipInfo[] = content.scholarshipTypesData as ScholarshipInfo[];


