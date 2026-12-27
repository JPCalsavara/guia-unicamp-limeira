// Catalogo unico dos cursos atendidos pelo portal nos campi de Limeira.
// O campus serve apenas para agrupar a escolha na interface; a personalizacao
// de conteudo, o cookie de preferencias e a telemetria usam somente o curso.
// As duracoes seguem a matriz regular de cada curso e serao conferidas na
// coleta por curso da issue 61.

import content from '@/content/data/courses.json';

export type CampusId = 'ft' | 'fca';

export interface CampusDefinition {
  id: CampusId;
  shortName: string;
  name: string;
}

// Ids dos cursos: definem o tipo CourseId usado em rotas, cookie e telemetria.
// Nome, sigla, campus e duracao ficam em src/content/data/courses.json.
export const COURSE_IDS = [
  'bsi',
  'tads',
  'eng-ambiental',
  'eng-telecomunicacoes',
  'eng-transportes',
  'saneamento-ambiental',
  'ia-ciencia-dados',
  'administracao',
  'adm-publica',
  'ciencias-esporte',
  'eng-manufatura',
  'eng-producao',
  'gestao-agronegocio',
  'gestao-comercio-internacional',
  'gestao-politicas-publicas',
  'nutricao',
] as const;

export type CourseId = (typeof COURSE_IDS)[number];

export interface CourseDefinition {
  id: CourseId;
  campus: CampusId;
  shortName: string;
  name: string;
  durationSemesters: number;
  // Permite oferecer anos extras no seletor de perfil para catalogos anteriores
  // com matriz mais longa que o catalogo vigente, como TADS ate 2025 com 7 semestres.
  maxProfileYears?: number;
}

export const CAMPUSES: readonly CampusDefinition[] = content.CAMPUSES as CampusDefinition[];

// Confere o catalogo do conteudo contra os ids do codigo, na mesma ordem.
function validateCourses(raw: unknown): readonly CourseDefinition[] {
  const list = raw as CourseDefinition[];
  const campusIds = new Set(CAMPUSES.map((campus) => campus.id));
  const ids = list.map((course) => course.id);
  if (ids.join() !== COURSE_IDS.join()) {
    throw new Error(`Cursos do conteudo diferem de COURSE_IDS: ${ids.join(', ')}`);
  }
  list.forEach((course) => {
    if (!campusIds.has(course.campus)) throw new Error(`Campus desconhecido no curso ${course.id}`);
    if (!Number.isInteger(course.durationSemesters) || course.durationSemesters <= 0) {
      throw new Error(`Duracao invalida no curso ${course.id}`);
    }
    if (
      course.maxProfileYears !== undefined &&
      (!Number.isInteger(course.maxProfileYears) || course.maxProfileYears < Math.ceil(course.durationSemesters / 2))
    ) {
      throw new Error(`Maximo de anos de perfil invalido no curso ${course.id}`);
    }
  });
  return list;
}

export const COURSES: readonly CourseDefinition[] = validateCourses(content.COURSES);

const courseById = new Map<string, CourseDefinition>(COURSES.map((course) => [course.id, course]));

export function isCourseId(value: unknown): value is CourseId {
  return typeof value === 'string' && courseById.has(value);
}

export function getCourse(id: CourseId): CourseDefinition {
  return courseById.get(id) as CourseDefinition;
}

export function getCoursesByCampus(campus: CampusId): CourseDefinition[] {
  return COURSES.filter((course) => course.campus === campus);
}

export function getCourseYears(id: CourseId): number {
  return Math.ceil(getCourse(id).durationSemesters / 2);
}

export function getCourseMaxProfileYears(id: CourseId): number {
  const course = getCourse(id);
  return course.maxProfileYears ?? Math.ceil(course.durationSemesters / 2);
}
