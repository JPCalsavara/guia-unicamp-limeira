// Cookie unico de preferencias do portal.
// Guarda curso, ano, modo de cor e acessibilidade num JSON pequeno, legivel tambem no
// servidor para futuras variantes renderizadas por curso. O campus nao entra
// aqui: ele so agrupa a escolha do curso na interface.
import { isCourseId, type CourseId } from '@/data/courses';
import { STORAGE_KEYS } from './storageKeys';
import type { ColorFilterOption, ColorModeOption, FontSizeOption } from './types';

export const PREFS_COOKIE = 'ft_prefs';
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export interface StoredPreferences {
  course?: CourseId;
  year?: number;
  semester?: number;
  fontSize?: FontSizeOption;
  colorFilter?: ColorFilterOption;
  vlibras?: boolean;
  colorMode?: ColorModeOption;
}

const COLOR_MODES: ColorModeOption[] = ['light', 'dark'];
const FONT_SIZES: FontSizeOption[] = ['normal', 'large', 'extralarge'];
const COLOR_FILTERS: ColorFilterOption[] = [
  'none',
  'protanopia',
  'deuteranopia',
  'tritanopia',
  'achromatopsia',
  'high-contrast-yellow',
];

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

// Mapeamento retrocompativel para cursos de Gestao da FCA extintos em 2014
// e substituidos oficialmente por Administracao 109g e Administracao Publica 110g.
const LEGACY_COURSE_ALIASES: Readonly<Record<string, CourseId>> = {
  'gestao-agronegocio': 'administracao',
  'gestao-comercio-internacional': 'administracao',
  'gestao-politicas-publicas': 'adm-publica',
};

function resolveCourseId(raw: unknown): CourseId | undefined {
  if (typeof raw !== 'string') return undefined;
  if (isCourseId(raw)) return raw;
  return LEGACY_COURSE_ALIASES[raw];
}

// Descarta campos invalidos, para que um cookie adulterado nunca quebre a pagina.
export function sanitizePreferences(raw: unknown): StoredPreferences {
  if (!raw || typeof raw !== 'object') return {};
  const value = raw as Record<string, unknown>;
  const prefs: StoredPreferences = {};
  const resolvedCourse = resolveCourseId(value.course);
  if (resolvedCourse) prefs.course = resolvedCourse;
  if (isPositiveInteger(value.year)) prefs.year = value.year;
  if (isPositiveInteger(value.semester)) prefs.semester = value.semester;
  if (FONT_SIZES.includes(value.fontSize as FontSizeOption)) prefs.fontSize = value.fontSize as FontSizeOption;
  if (COLOR_FILTERS.includes(value.colorFilter as ColorFilterOption)) {
    prefs.colorFilter = value.colorFilter as ColorFilterOption;
  }
  if (typeof value.vlibras === 'boolean') prefs.vlibras = value.vlibras;
  if (COLOR_MODES.includes(value.colorMode as ColorModeOption)) prefs.colorMode = value.colorMode as ColorModeOption;
  return prefs;
}

// Aceita o valor cru do cookie, codificado ou nao, vindo do navegador ou do servidor.
export function parsePreferencesCookie(rawValue: string | undefined | null): StoredPreferences {
  if (!rawValue) return {};
  try {
    return sanitizePreferences(JSON.parse(decodeURIComponent(rawValue)));
  } catch {
    return {};
  }
}

function readRawCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${PREFS_COOKIE}=`;
  const entry = document.cookie.split('; ').find((part) => part.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : null;
}

export function hasPreferencesCookie(): boolean {
  return readRawCookie() !== null;
}

export function readPreferencesCookie(): StoredPreferences {
  return parsePreferencesCookie(readRawCookie());
}

export function writePreferencesCookie(prefs: StoredPreferences): void {
  if (typeof document === 'undefined') return;
  const value = encodeURIComponent(JSON.stringify(sanitizePreferences(prefs)));
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${PREFS_COOKIE}=${value}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax${secure}`;
}

// Mescla os campos informados no cookie atual. Campos com undefined sao removidos.
export function updatePreferencesCookie(patch: Partial<Record<keyof StoredPreferences, unknown>>): StoredPreferences {
  const next = { ...readPreferencesCookie(), ...patch } as Record<string, unknown>;
  Object.keys(next).forEach((key) => {
    if (next[key] === undefined) delete next[key];
  });
  const sanitized = sanitizePreferences(next);
  writePreferencesCookie(sanitized);
  return sanitized;
}

// Leva as preferencias salvas em localStorage pelas versoes anteriores para o
// cookie, uma unica vez. As chaves antigas so sao apagadas se o cookie foi
// gravado, para nao perder nada em navegadores que bloqueiam cookies.
export function migrateLegacyPreferences(): StoredPreferences {
  if (hasPreferencesCookie()) return readPreferencesCookie();
  const legacy: Record<string, unknown> = {};
  try {
    const font = localStorage.getItem(STORAGE_KEYS.ACCESSIBILITY_FONT);
    if (font) legacy.fontSize = font;
    const filter = localStorage.getItem(STORAGE_KEYS.ACCESSIBILITY_FILTER);
    if (filter) legacy.colorFilter = filter;
    const vlibras = localStorage.getItem(STORAGE_KEYS.ACCESSIBILITY_VLIBRAS);
    if (vlibras) legacy.vlibras = vlibras === 'true';
    const profile = localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE);
    if (profile) {
      const parsed = JSON.parse(profile) as Record<string, unknown>;
      legacy.course = parsed.course;
      legacy.year = parsed.year;
      legacy.semester = parsed.semester;
    }
  } catch {
    return {};
  }
  const prefs = sanitizePreferences(legacy);
  if (Object.keys(prefs).length === 0) return prefs;
  writePreferencesCookie(prefs);
  if (hasPreferencesCookie()) {
    try {
      [
        STORAGE_KEYS.ACCESSIBILITY_FONT,
        STORAGE_KEYS.ACCESSIBILITY_FILTER,
        STORAGE_KEYS.ACCESSIBILITY_VLIBRAS,
        STORAGE_KEYS.STUDENT_PROFILE,
      ].forEach((key) => localStorage.removeItem(key));
    } catch {
      // Mantem as chaves antigas se o armazenamento local estiver bloqueado
    }
  }
  return prefs;
}
