import content from '@/content/data/academic.json';
import {
  getCourseCurriculum,
  getLatestCurriculumVersion,
  type CurriculumSubjectType,
  type CurriculumVersion,
} from '@/data/curricula';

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
  type: CurriculumSubjectType;
  note?: string;
  catalogUrl?: string;
}

export interface SemesterCurriculum {
  semesterNumber: number;
  semesterLabel: string;
  totalCredits: number;
  subjects: CourseSubject[];
}

function mapVersionToSemesters(version: CurriculumVersion): SemesterCurriculum[] {
  return version.semestres.map((sem) => ({
    semesterNumber: sem.numero,
    semesterLabel: sem.rotulo,
    totalCredits: sem.totalCreditos,
    subjects: sem.disciplinas.map((disc) => ({
      code: disc.codigo,
      name: disc.nome,
      credits: disc.creditos,
      type: disc.tipo,
      note: disc.resumoEmenta,
      catalogUrl: disc.urlDac,
    })),
  }));
}

// Derivadas da fonte unica em src/content/data/curricula/
export const bsiCurriculumData: SemesterCurriculum[] = mapVersionToSemesters(
  getLatestCurriculumVersion(getCourseCurriculum('bsi'))
);

export const tadsCurriculumData: SemesterCurriculum[] = mapVersionToSemesters(
  getLatestCurriculumVersion(getCourseCurriculum('tads'))
);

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


