// Catalogo unico dos cursos atendidos pelo portal nos campi de Limeira.
// O campus serve apenas para agrupar a escolha na interface; a personalizacao
// de conteudo, o cookie de preferencias e a telemetria usam somente o curso.
// As duracoes seguem a matriz regular de cada curso e serao conferidas na
// coleta por curso da issue 61.

export type CampusId = 'ft' | 'fca';

export interface CampusDefinition {
  id: CampusId;
  shortName: string;
  name: string;
}

export const CAMPUSES: readonly CampusDefinition[] = [
  { id: 'ft', shortName: 'FT', name: 'Faculdade de Tecnologia' },
  { id: 'fca', shortName: 'FCA', name: 'Faculdade de Ciências Aplicadas' },
];

export const COURSES = [
  { id: 'bsi', campus: 'ft', shortName: 'BSI', name: 'Sistemas de Informação', durationSemesters: 8 },
  { id: 'tads', campus: 'ft', shortName: 'TADS', name: 'Analise e Desenvolvimento de Sistemas', durationSemesters: 6 },
  { id: 'eng-ambiental', campus: 'ft', shortName: 'Eng. Ambiental', name: 'Engenharia Ambiental', durationSemesters: 10 },
  { id: 'eng-telecomunicacoes', campus: 'ft', shortName: 'Eng. Telecom', name: 'Engenharia de Telecomunicações', durationSemesters: 10 },
  { id: 'eng-transportes', campus: 'ft', shortName: 'Eng. Transportes', name: 'Engenharia de Transportes', durationSemesters: 10 },
  { id: 'administracao', campus: 'fca', shortName: 'Administração', name: 'Administração', durationSemesters: 8 },
  { id: 'adm-publica', campus: 'fca', shortName: 'Adm. Pública', name: 'Administração Pública', durationSemesters: 8 },
  { id: 'ciencias-esporte', campus: 'fca', shortName: 'Ciências do Esporte', name: 'Ciências do Esporte', durationSemesters: 8 },
  { id: 'eng-manufatura', campus: 'fca', shortName: 'Eng. Manufatura', name: 'Engenharia de Manufatura', durationSemesters: 10 },
  { id: 'eng-producao', campus: 'fca', shortName: 'Eng. Produção', name: 'Engenharia de Produção', durationSemesters: 10 },
  { id: 'gestao-agronegocio', campus: 'fca', shortName: 'Agronegócio', name: 'Gestão do Agronegócio', durationSemesters: 8 },
  { id: 'gestao-comercio-internacional', campus: 'fca', shortName: 'Comércio Internacional', name: 'Gestão de Comércio Internacional', durationSemesters: 8 },
  { id: 'gestao-politicas-publicas', campus: 'fca', shortName: 'Políticas Públicas', name: 'Gestão de Políticas Públicas', durationSemesters: 8 },
  { id: 'nutricao', campus: 'fca', shortName: 'Nutrição', name: 'Nutrição', durationSemesters: 8 },
] as const satisfies readonly {
  id: string;
  campus: CampusId;
  shortName: string;
  name: string;
  durationSemesters: number;
}[];

export type CourseDefinition = (typeof COURSES)[number];
export type CourseId = CourseDefinition['id'];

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
