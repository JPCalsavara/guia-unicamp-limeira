// Parser puro do HTML oficial do Calendario Escolar da Graduacao da DAC.
// Sem dependencia de rede ou DOM; usado por scripts/sync-dac-calendar.ts e testado em Vitest.

import type { CampusScope } from '@/data/academicCalendar';
import type { CourseId } from '@/data/courses';

export type DacEventCategory =
  | 'matricula'
  | 'aulas'
  | 'feriados'
  | 'trancamento'
  | 'avaliacoes'
  | 'conclusao';

export type DacSemesterKey = '1S' | '2S' | 'verao';
export type DacEventTier = 'essential' | 'complete';

export interface DacCalendarEvent {
  id: string;
  year: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  dateLabel: string; // ex: "23 Fev" ou "11 a 13 Fev" ou "23 Fev a 27 Abr"
  shortTitle: string;
  description: string;
  category: DacEventCategory;
  categoryLabel: string;
  semester: DacSemesterKey;
  tier: DacEventTier;
  campusScope: CampusScope;
  courseSlugs?: CourseId[];
  officialUrl: string;
}

export interface DacCalendarSnapshot {
  syncedAt: string; // ISO date YYYY-MM-DD
  years: number[];
  sourceUrls: Record<string, string>;
  events: DacCalendarEvent[];
}

const MONTH_NAME_TO_NUMBER: Record<string, number> = {
  janeiro: 1,
  fevereiro: 2,
  março: 3,
  marco: 3,
  abril: 4,
  maio: 5,
  junho: 6,
  julho: 7,
  agosto: 8,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12,
};

const MONTH_SHORT_PT = [
  '',
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
];

const CATEGORY_LABELS: Record<DacEventCategory, string> = {
  matricula: 'Matrícula',
  aulas: 'Aulas',
  feriados: 'Feriados e Recessos',
  trancamento: 'Trancamento',
  avaliacoes: 'Avaliações',
  conclusao: 'Formatura',
};

const HTML_ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&lt;': '<',
  '&gt;': '>',
  '&aacute;': 'á',
  '&Aacute;': 'Á',
  '&agrave;': 'à',
  '&Agrave;': 'À',
  '&acirc;': 'â',
  '&Acirc;': 'Â',
  '&atilde;': 'ã',
  '&Atilde;': 'Ã',
  '&eacute;': 'é',
  '&Eacute;': 'É',
  '&ecirc;': 'ê',
  '&Ecirc;': 'Ê',
  '&iacute;': 'í',
  '&Iacute;': 'Í',
  '&oacute;': 'ó',
  '&Oacute;': 'Ó',
  '&ocirc;': 'ô',
  '&Ocirc;': 'Ô',
  '&otilde;': 'õ',
  '&Otilde;': 'Õ',
  '&uacute;': 'ú',
  '&Uacute;': 'Ú',
  '&ccedil;': 'ç',
  '&Ccedil;': 'Ç',
  '&ordm;': 'º',
  '&ordf;': 'ª',
  '&ndash;': '-',
  '&mdash;': '-',
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function decodeHtmlText(raw: string): string {
  let decoded = raw.replace(/<[^>]+>/g, ' ');
  for (const [entity, char] of Object.entries(HTML_ENTITIES)) {
    decoded = decoded.split(entity).join(char);
  }
  decoded = decoded.replace(/&#(\d+);/g, (_, code) =>
    String.fromCharCode(Number(code)),
  );
  return decoded.replace(/\s+/g, ' ').trim();
}

// Sanitiza pontuacao proibida pela ADR 0001 sem alterar o sentido oficial do texto da DAC.
export function sanitizeAdr0001Text(text: string): string {
  return text
    .replace(/\s*[—–]\s*/g, ' · ')
    .replace(/\s*\(\s*/g, ', ')
    .replace(/\s*\)\s*/g, ' ')
    .replace(/\s+,/g, ',')
    .replace(/,\s*\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function normalizeLookup(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function formatDateRangeLabel(startDate: string, endDate: string): string {
  const [, smStr, sdStr] = startDate.split('-');
  const [, emStr, edStr] = endDate.split('-');
  const sm = Number(smStr);
  const sd = Number(sdStr);
  const em = Number(emStr);
  const ed = Number(edStr);

  if (startDate === endDate) {
    return `${pad2(sd)} ${MONTH_SHORT_PT[sm]}`;
  }
  if (sm === em) {
    return `${pad2(sd)} a ${pad2(ed)} ${MONTH_SHORT_PT[sm]}`;
  }
  return `${pad2(sd)} ${MONTH_SHORT_PT[sm]} a ${pad2(ed)} ${MONTH_SHORT_PT[em]}`;
}

export function parseDacDateExpression(
  expr: string,
  year: number,
  month: number,
): { startDate: string; endDate: string } | null {
  const cleaned = expr.trim().replace(/\s+/g, ' ');

  const single = cleaned.match(/^(\d{1,2})$/);
  if (single) {
    const day = Number(single[1]);
    const iso = formatIsoDate(year, month, day);
    return { startDate: iso, endDate: iso };
  }

  const sameMonth = cleaned.match(/^(\d{1,2})\s+(?:a|e)\s+(\d{1,2})$/i);
  if (sameMonth) {
    const d1 = Number(sameMonth[1]);
    const d2 = Number(sameMonth[2]);
    return {
      startDate: formatIsoDate(year, month, d1),
      endDate: formatIsoDate(year, month, d2),
    };
  }

  const crossMonth = cleaned.match(/^(\d{1,2})\s+a\s+(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?$/i);
  if (crossMonth) {
    const d1 = Number(crossMonth[1]);
    const d2 = Number(crossMonth[2]);
    const m2 = Number(crossMonth[3]);
    const explicitEndYear = crossMonth[4] ? Number(crossMonth[4]) : null;
    const endYear = explicitEndYear ?? (m2 < month ? year + 1 : year);
    return {
      startDate: formatIsoDate(year, month, d1),
      endDate: formatIsoDate(endYear, m2, d2),
    };
  }

  return null;
}

function isNonLimeiraExclusiveEvent(normDesc: string): boolean {
  const excludedTerms = [
    'odontologia de piracicaba',
    'campus de piracicaba',
    'campus de campinas',
    'campus barao geraldo',
    'fop',
    'ciencias medicas',
    'internato medico',
    'curso de medicina',
    'instituto de artes',
    'artes cenicas',
    'artes visuais',
    'curso de musica',
    'curso de danca',
    'curso de farmacia',
    'curso de fonoaudiologia',
    'curso de enfermagem',
  ];
  return excludedTerms.some((term) => normDesc.includes(term));
}

function classifyCategory(normDesc: string, normTopic: string): DacEventCategory {
  if (
    normTopic.includes('feriado') ||
    normTopic.includes('expediente suspenso') ||
    normDesc.includes('nao havera atividades') ||
    normDesc.includes('confraternizacao universal') ||
    normDesc.includes('tiradentes') ||
    normDesc.includes('paixao de cristo') ||
    normDesc.includes('dia do trabalho') ||
    normDesc.includes('corpus christi') ||
    normDesc.includes('revolucao constitucionalista') ||
    normDesc.includes('independencia') ||
    normDesc.includes('nossa senhora aparecida') ||
    normDesc.includes('finados') ||
    normDesc.includes('proclamacao da republica') ||
    normDesc.includes('consciencia negra') ||
    normDesc.includes('natal') ||
    normDesc.includes('feriado') ||
    normDesc.includes('expediente suspenso') ||
    normDesc.includes('recesso')
  ) {
    return 'feriados';
  }

  if (
    normDesc.includes('trancamento') ||
    normDesc.includes('cancelamento de matricula')
  ) {
    return 'trancamento';
  }

  if (
    normDesc.includes('colacoes de grau') ||
    normDesc.includes('colacao de grau') ||
    normDesc.includes('integralizacao') ||
    normDesc.includes('diploma') ||
    normDesc.includes('formatura')
  ) {
    return 'conclusao';
  }

  if (
    normDesc.includes('desistencia de matricula') ||
    normDesc.includes('alteracao de matricula') ||
    normDesc.includes('confirmacao de matricula') ||
    normDesc.includes('relatorio de matricula') ||
    normDesc.includes('relatorios de matricula') ||
    normDesc.includes('matricula em disciplina') ||
    normDesc.includes('matricula de') ||
    normDesc.includes('matricula do') ||
    normDesc.includes('matricula para') ||
    normDesc.includes('vagas remanescentes') ||
    normDesc.includes('estudante especial') ||
    normDesc.includes('reingresso')
  ) {
    return 'matricula';
  }

  if (
    normDesc.includes('exame final') ||
    normDesc.includes('exames finais') ||
    normDesc.includes('sistema de recuperacao') ||
    normDesc.includes('proficiencia') ||
    normDesc.includes('notas e frequencias') ||
    normDesc.includes('divulgacao de notas')
  ) {
    return 'avaliacoes';
  }

  if (
    normDesc.includes('inicio das aulas') ||
    normDesc.includes('termino das aulas') ||
    normDesc.includes('periodo letivo') ||
    normDesc.includes('ferias de verao') ||
    normDesc.includes('integracao dos ingressantes') ||
    normDesc.includes('estagios e atividades praticas')
  ) {
    return 'aulas';
  }

  return 'matricula';
}

function classifySemester(normDesc: string, startMonth: number): DacSemesterKey {
  if (normDesc.includes('ferias de verao')) {
    return 'verao';
  }
  if (normDesc.includes('1º periodo letivo') || normDesc.includes('1o periodo letivo')) {
    return '1S';
  }
  if (normDesc.includes('2º periodo letivo') || normDesc.includes('2o periodo letivo')) {
    return '2S';
  }
  return startMonth <= 6 ? '1S' : '2S';
}

function classifyTier(
  normDesc: string,
  category: DacEventCategory,
): DacEventTier {
  if (category === 'feriados') {
    return 'essential';
  }

  const nicheSignals = [
    'vagas remanescentes',
    'processo seletivo aberto',
    'aproveitamento de estudos',
    'estudante especial',
    'remanejamento',
    'transferencia',
    'mudanca de curso',
    'reingresso',
    'mobilidade',
    'programa de intercambio',
    'profis',
    'vagas olimpicas',
    'vestibular indigena',
    'enem',
    'ead',
    'turmas especiais',
    'solicitacao de matricula em disciplina de pos',
    'enade',
    'teste de proficiencia',
    'trancamento de matricula automatico',
    'relatorio de matricula do sistema de recuperacao',
  ];

  // Excecao: inicio/termino de aulas mesmo citando turmas especiais continua essencial!
  const coreSignals = [
    'inicio das aulas',
    'termino das aulas',
    'alteracao de matricula em disciplina',
    'desistencia de matricula em disciplina',
    'ultimo dia para solicitacao de desistencia',
    'ultimo dia para solicitacao de trancamento',
    'matricula em disciplina para o',
    'matricula em disciplinas para o',
    'matricula em disciplina do',
    'exame final',
    'exames finais',
    'colacoes de grau',
    'colacao de grau',
    'relatorios de matricula e de integralizacao',
    'estagios e atividades praticas supervisionadas da area da saude',
    'atividades de integracao dos ingressantes',
  ];

  if (coreSignals.some((signal) => normDesc.includes(signal))) {
    return 'essential';
  }

  if (nicheSignals.some((signal) => normDesc.includes(signal))) {
    return 'complete';
  }

  if (category === 'trancamento' && normDesc.includes('inicio do prazo')) {
    return 'complete';
  }

  if (category === 'trancamento' || category === 'avaliacoes') {
    return 'essential';
  }

  return 'complete';
}

function buildShortTitle(
  description: string,
  normDesc: string,
  category: DacEventCategory,
  officialTopic?: string,
): string {
  if (normDesc.includes('nao havera atividades') && normDesc.includes('limeira')) {
    return 'Feriado de Limeira · Sem aulas';
  }
  if (normDesc.includes('nao havera atividades')) {
    return 'Sem aulas · Feriado ou recesso';
  }
  if (category === 'feriados') {
    const clean = description.replace(/\.$/, '').trim();
    if (clean.length <= 34) return clean;
    return 'Feriado · Sem aulas';
  }
  if (normDesc.includes('inicio das aulas') && normDesc.includes('ferias de verao')) {
    return 'Início aulas · Verão';
  }
  if (normDesc.includes('termino das aulas') && normDesc.includes('ferias de verao')) {
    return 'Fim das aulas · Verão';
  }
  if (normDesc.includes('exame final') && normDesc.includes('ferias de verao')) {
    return 'Exame final · Verão';
  }
  if (normDesc.includes('inicio das aulas')) {
    return 'Início das aulas';
  }
  if (normDesc.includes('termino das aulas')) {
    return 'Fim das aulas';
  }
  if (normDesc.includes('alteracao de matricula')) {
    return 'Alteração de Matrícula';
  }
  if (normDesc.includes('desistencia de matricula')) {
    return 'Desistência de Disciplina';
  }
  if (normDesc.includes('confirmacao de matricula')) {
    return 'Confirmação de Matrícula';
  }
  if (normDesc.includes('relatorios de matricula')) {
    return 'Relatório de Matrícula';
  }
  if (normDesc.includes('relatorio de matricula') && normDesc.includes('verao')) {
    return 'Relatório · Verão';
  }
  if (normDesc.includes('matricula em disciplina') && normDesc.includes('verao')) {
    return 'Matrícula · Férias de Verão';
  }
  if (normDesc.includes('matricula em disciplina')) {
    return 'Matrícula em Disciplinas';
  }
  if (normDesc.includes('trancamento')) {
    return 'Trancamento de Matrícula';
  }
  if (normDesc.includes('exame final') || normDesc.includes('exames finais')) {
    return 'Exames Finais';
  }
  if (normDesc.includes('sistema de recuperacao')) {
    return 'Sistema de Recuperação';
  }
  if (normDesc.includes('colacoes de grau') || normDesc.includes('colacao de grau')) {
    return 'Colação de Grau';
  }
  if (normDesc.includes('integracao dos ingressantes')) {
    return 'Integração de Calouros';
  }
  if (normDesc.includes('estagios e atividades praticas') && normDesc.includes('saude')) {
    return 'Estágios · Área da Saúde';
  }
  if (normDesc.includes('aproveitamento de estudos')) {
    return 'Aproveitamento de Estudos';
  }
  if (normDesc.includes('vagas remanescentes')) {
    return 'Vagas Remanescentes';
  }
  if (normDesc.includes('estudante especial')) {
    return 'Estudante Especial';
  }

  if (officialTopic && officialTopic.length <= 36) {
    return sanitizeAdr0001Text(officialTopic);
  }

  const trimmed = description.replace(/\.$/, '').trim();
  return trimmed.length <= 38 ? trimmed : `${trimmed.slice(0, 35).trim()}...`;
}

function classifyLimeiraScope(normDesc: string): {
  campusScope: CampusScope;
  courseSlugs?: CourseId[];
} {
  if (normDesc.includes('area da saude')) {
    return {
      campusScope: 'fca',
      courseSlugs: ['nutricao', 'ciencias-esporte'],
    };
  }
  return { campusScope: 'all' };
}

export function parseDacCalendarHtml(
  html: string,
  year: number,
  officialUrl: string,
): DacCalendarEvent[] {
  const tableMatch = html.match(/<table[^>]*>([\s\S]*?)<\/table>/i);
  if (!tableMatch) {
    return [];
  }

  const rows = tableMatch[1].match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) ?? [];
  const events: DacCalendarEvent[] = [];

  let currentMonth = 0;
  let currentBlockYear = year;
  let lastDateExpr = '';
  let seq = 0;

  for (const rowHtml of rows) {
    const cellMatches = rowHtml.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) ?? [];
    const cells = cellMatches.map(decodeHtmlText).filter((c) => c.length > 0);
    if (cells.length === 0) continue;

    // Cabecalho de mes: ex "Janeiro de 2026". Ignora blocos de meses do ano seguinte exibidos ao fim da tabela.
    const monthMatch = cells[0].match(/^([A-Za-zÀ-ÿ]+)\s+de\s+(\d{4})$/);
    if (cells.length === 1 && monthMatch) {
      const mNum = MONTH_NAME_TO_NUMBER[monthMatch[1].toLowerCase()];
      const headerYear = Number(monthMatch[2]);
      if (mNum) {
        currentBlockYear = headerYear;
        currentMonth = headerYear === year ? mNum : 0;
        lastDateExpr = '';
        continue;
      }
    }

    if (currentMonth === 0 || currentBlockYear !== year) continue;

    let dateExpr = '';
    let officialTopic = '';
    let rawDescription = '';

    const firstStartsWithDate = /^\d{1,2}(?:\s+(?:a|e)\s+\d{1,2}(?:\.\d{1,2})?)?$/i.test(
      cells[0],
    );

    if (firstStartsWithDate) {
      dateExpr = cells[0];
      lastDateExpr = dateExpr;
      if (cells.length >= 3) {
        officialTopic = cells[1];
        rawDescription = cells.slice(2).join(' ');
      } else if (cells.length === 2) {
        rawDescription = cells[1];
      }
    } else if (lastDateExpr) {
      // Linha com rowspan herdando a data da linha anterior
      dateExpr = lastDateExpr;
      if (cells.length >= 2) {
        officialTopic = cells[0];
        rawDescription = cells.slice(1).join(' ');
      } else {
        rawDescription = cells[0];
      }
    } else {
      continue;
    }

    if (!rawDescription) continue;

    const parsedDate = parseDacDateExpression(dateExpr, year, currentMonth);
    if (!parsedDate) continue;

    const cleanDescription = sanitizeAdr0001Text(rawDescription);
    const normDesc = normalizeLookup(cleanDescription);
    const normTopic = normalizeLookup(officialTopic);

    if (isNonLimeiraExclusiveEvent(normDesc)) {
      continue;
    }

    const category = classifyCategory(normDesc, normTopic);
    const semester = classifySemester(normDesc, currentMonth);
    const tier = classifyTier(normDesc, category);
    const shortTitle = sanitizeAdr0001Text(
      buildShortTitle(cleanDescription, normDesc, category, officialTopic),
    );
    const scope = classifyLimeiraScope(normDesc);

    seq += 1;
    events.push({
      id: `dac-${year}-${pad2(currentMonth)}-${pad2(seq)}`,
      year,
      startDate: parsedDate.startDate,
      endDate: parsedDate.endDate,
      dateLabel: formatDateRangeLabel(parsedDate.startDate, parsedDate.endDate),
      shortTitle,
      description: cleanDescription,
      category,
      categoryLabel: CATEGORY_LABELS[category],
      semester,
      tier,
      campusScope: scope.campusScope,
      ...(scope.courseSlugs ? { courseSlugs: scope.courseSlugs } : {}),
      officialUrl,
    });
  }

  return events;
}
