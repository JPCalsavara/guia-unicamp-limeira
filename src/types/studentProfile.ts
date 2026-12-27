import { COURSES, getCourseMaxProfileYears, getCourseYears, type CourseId } from '@/data/courses';

export type { CourseId } from '@/data/courses';

export type JourneyStage = 'calouro' | 'meio' | 'formando';

export type StudentPriority = 'mercado' | 'pesquisa' | 'empreendedorismo' | 'cicloBasico';

export type StudentAvailability = 'baixa' | 'media' | 'alta';

export interface StudentProfile {
  course: CourseId | null;
  year: number | null;
  semester: number | null;
  stage: JourneyStage | null;
}

export const COURSE_MAX_YEARS = Object.fromEntries(
  COURSES.map((course) => [course.id, getCourseMaxProfileYears(course.id)])
) as Record<CourseId, number>;

// Primeiro ano e calouro, ultimo ano do curso e formando, o restante e meio.
// Sem curso informado, assume a duracao de quatro anos.
export function computeJourneyStageFromYear(year: number | null, course: CourseId | null): JourneyStage | null {
  if (!year) return null;
  if (year === 1) return 'calouro';
  const lastYear = course ? getCourseYears(course) : 4;
  return year >= lastYear ? 'formando' : 'meio';
}

export function computeJourneyStage(semester: number | null): JourneyStage | null {
  if (!semester) return null;
  if (semester <= 2) return 'calouro';
  if (semester <= 6) return 'meio';
  return 'formando';
}

export const COURSE_NAMES = Object.fromEntries(
  COURSES.map((course) => [course.id, course.name])
) as Record<CourseId, string>;

export const COURSE_SHORT_NAMES = Object.fromEntries(
  COURSES.map((course) => [course.id, course.shortName])
) as Record<CourseId, string>;

export const COURSE_MAX_SEMESTERS = Object.fromEntries(
  COURSES.map((course) => [course.id, course.durationSemesters])
) as Record<CourseId, number>;
