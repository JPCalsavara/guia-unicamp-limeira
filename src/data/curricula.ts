import type { CourseId } from '@/data/courses';
import bsiRaw from '@/content/data/curricula/bsi.json';
import tadsRaw from '@/content/data/curricula/tads.json';
import engAmbientalRaw from '@/content/data/curricula/eng-ambiental.json';
import engTelecomRaw from '@/content/data/curricula/eng-telecomunicacoes.json';
import engTransportesRaw from '@/content/data/curricula/eng-transportes.json';
import saneamentoRaw from '@/content/data/curricula/saneamento-ambiental.json';
import iaRaw from '@/content/data/curricula/ia-ciencia-dados.json';
import administracaoRaw from '@/content/data/curricula/administracao.json';
import admPublicaRaw from '@/content/data/curricula/adm-publica.json';
import cienciasEsporteRaw from '@/content/data/curricula/ciencias-esporte.json';
import engManufaturaRaw from '@/content/data/curricula/eng-manufatura.json';
import engProducaoRaw from '@/content/data/curricula/eng-producao.json';
import nutricaoRaw from '@/content/data/curricula/nutricao.json';
import relacoesInternacionaisRaw from '@/content/data/curricula/relacoes-internacionais.json';

export type CurriculumSubjectType =
  | 'obrigatoria'
  | 'eletiva'
  | 'extensao'
  | 'pratica'
  | 'tcc'
  | 'estagio';

export interface SubjectVector {
  T: number;
  P: number;
  L: number;
  O: number;
  D: number;
  OE: number;
  PE: number;
}

export interface CurriculumSubject {
  codigo: string;
  nome: string;
  creditos: number;
  vetor: SubjectVector;
  creditosExtensao: number;
  tipo: CurriculumSubjectType;
  preRequisitos: string[];
  oferecimento: string;
  eixo: string;
  resumoEmenta: string;
  urlDac: string;
}

export interface CurriculumSemester {
  numero: number;
  rotulo: string;
  totalCreditos: number;
  disciplinas: CurriculumSubject[];
}

export interface CurriculumEnfase {
  id: string;
  nome: string;
  creditosTotais: number;
  semestres: CurriculumSemester[];
}

export interface CurriculumElectiveRule {
  bloco: string;
  regra: string;
  creditosExigidos: number | null;
  quantidadeOpcoes: number;
  opcoes: string[];
}

export interface CurriculumVersionDiff {
  versaoAnteriorId: string;
  resumo: string;
  disciplinasAdicionadas: string[];
  disciplinasRemovidas: string[];
  alteracoesSemestre: string[];
  alteracoesCreditos: string[];
  alteracoesExtensao: string[];
}

export interface CurriculumIntegralizacao {
  duracaoSugeridaSemestres: number;
  prazoMinimoSemestres: number;
  prazoMaximoSemestres: number;
  creditosTotais: number;
  cargaHorariaTotalHoras: number;
  cargaHorariaExtensaoHoras: number;
  creditosExtensao: number;
  creditosExtensaoObrigatoriasGrade: number;
  limiteCreditosSemestre: number;
  textoOficialDac: string;
}

export interface CurriculumVersion {
  id: string;
  titulo: string;
  anoReferenciaDac: number;
  anosIngresso: number[];
  ppcReferencia: string;
  urlCatalogoDac: string;
  urlGradeDac: string;
  integralizacao: CurriculumIntegralizacao;
  regrasEletivas: CurriculumElectiveRule[];
  diferencasEmRelacaoAnterior: CurriculumVersionDiff | null;
  semestres: CurriculumSemester[];
  enfases?: CurriculumEnfase[];
}

export interface CourseCurriculumGeneralInfo {
  perfilEgresso: string;
  objetivos: string;
  estagio: string;
  tcc: string;
  extensao: string;
  eletivas: string;
  atividadesComplementares: string;
  eixosFormacao: string[];
  infraestruturaLaboratorios: string[];
  observacoesPortal: string[];
}

export interface CourseCurriculumLinks {
  siteCursoFt?: string;
  siteCursoFca?: string;
  ppcOficialPdf?: string;
  portalComplementar?: string;
  catalogosDac: string;
  catalogoMaisRecente: string;
  gradeMaisRecente: string;
  curriculoPlenoMaisRecente: string;
}

export interface CourseCurriculum {
  id: CurriculumCourseId;
  codigoDac: string;
  slugDac: string;
  nome: string;
  sigla: string;
  modalidade: string;
  unidade: string;
  unidadesCompartilhadas: string[];
  turno: string;
  janelaAnosIngresso: number[];
  linksOficiais: CourseCurriculumLinks;
  documentosPpcLocais: string[];
  informacoesGerais: CourseCurriculumGeneralInfo;
  catalogoPorAno: Record<string, string>;
  versoes: CurriculumVersion[];
}

export const CURRICULUM_COURSE_IDS = [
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
  'nutricao',
  'relacoes-internacionais',
] as const;

export type CurriculumCourseId = (typeof CURRICULUM_COURSE_IDS)[number];

export const CURRICULA_BY_COURSE: Readonly<Record<CurriculumCourseId, CourseCurriculum>> = {
  bsi: bsiRaw as unknown as CourseCurriculum,
  tads: tadsRaw as unknown as CourseCurriculum,
  'eng-ambiental': engAmbientalRaw as unknown as CourseCurriculum,
  'eng-telecomunicacoes': engTelecomRaw as unknown as CourseCurriculum,
  'eng-transportes': engTransportesRaw as unknown as CourseCurriculum,
  'saneamento-ambiental': saneamentoRaw as unknown as CourseCurriculum,
  'ia-ciencia-dados': iaRaw as unknown as CourseCurriculum,
  administracao: administracaoRaw as unknown as CourseCurriculum,
  'adm-publica': admPublicaRaw as unknown as CourseCurriculum,
  'ciencias-esporte': cienciasEsporteRaw as unknown as CourseCurriculum,
  'eng-manufatura': engManufaturaRaw as unknown as CourseCurriculum,
  'eng-producao': engProducaoRaw as unknown as CourseCurriculum,
  nutricao: nutricaoRaw as unknown as CourseCurriculum,
  'relacoes-internacionais': relacoesInternacionaisRaw as unknown as CourseCurriculum,
};

export const CURRICULA_LIST: readonly CourseCurriculum[] = CURRICULUM_COURSE_IDS.map(
  (id) => CURRICULA_BY_COURSE[id]
);

export function hasCourseCurriculum(courseId: CourseId | string | null | undefined): courseId is CurriculumCourseId {
  return typeof courseId === 'string' && Object.prototype.hasOwnProperty.call(CURRICULA_BY_COURSE, courseId);
}

export function getCourseCurriculum(courseId: CurriculumCourseId): CourseCurriculum {
  return CURRICULA_BY_COURSE[courseId];
}

export function getLatestCurriculumVersion(curriculum: CourseCurriculum): CurriculumVersion {
  return curriculum.versoes[curriculum.versoes.length - 1];
}

// Estima o catalogo mais provavel a partir do ano relativo do estudante no curso.
// Sem ano salvo ou fora da janela mapeada, retorna a versao mais recente do curso.
export function inferDefaultVersionId(
  curriculum: CourseCurriculum,
  profileYear: number | null | undefined,
  referenceYear: number = new Date().getFullYear()
): string {
  const latest = getLatestCurriculumVersion(curriculum);
  if (!profileYear || profileYear < 1) {
    return latest.id;
  }
  const estimatedEntryYear = referenceYear - (profileYear - 1);
  const direct = curriculum.catalogoPorAno[String(estimatedEntryYear)];
  if (direct && curriculum.versoes.some((v) => v.id === direct)) {
    return direct;
  }
  return latest.id;
}

export function formatEntryYears(years: readonly number[]): string {
  if (years.length === 0) return '';
  if (years.length === 1) return `Turma ${years[0]}`;
  const isContiguous = years.every((yr, idx) => idx === 0 || yr === years[idx - 1] + 1);
  if (isContiguous) {
    return `Turmas ${years[0]} a ${years[years.length - 1]}`;
  }
  return `Turmas ${years.join(', ')}`;
}

export type VectorKey = keyof SubjectVector;

export interface VectorEntry {
  key: VectorKey;
  hours: number;
}

export function getSubjectVectorEntries(vector: SubjectVector): VectorEntry[] {
  const entries: VectorEntry[] = [
    { key: 'T', hours: vector.T },
    { key: 'P', hours: vector.P },
    { key: 'L', hours: vector.L },
    { key: 'O', hours: vector.O },
  ];
  if (vector.D > 0) entries.push({ key: 'D', hours: vector.D });
  if (vector.OE > 0) entries.push({ key: 'OE', hours: vector.OE });
  if (vector.PE > 0) entries.push({ key: 'PE', hours: vector.PE });
  return entries;
}

export function formatSubjectVector(vector: SubjectVector): string {
  return getSubjectVectorEntries(vector)
    .map((entry) => `${entry.key} ${entry.hours}`)
    .join(' · ');
}
