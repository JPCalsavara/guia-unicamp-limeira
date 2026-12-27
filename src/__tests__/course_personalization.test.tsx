import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { track } from '@vercel/analytics';
import {
  CAMPUSES,
  COURSES,
  getCoursesByCampus,
  getCourseMaxProfileYears,
  getCourseYears,
  isCourseId,
} from '../data/courses';
import { computeJourneyStageFromYear } from '../types/studentProfile';
import {
  PREFS_COOKIE,
  migrateLegacyPreferences,
  parsePreferencesCookie,
  readPreferencesCookie,
  writePreferencesCookie,
} from '../modules/preferences/prefsCookie';
import { STORAGE_KEYS } from '../modules/preferences/storageKeys';
import { PreferencesProvider } from '../modules/preferences';
import { applyCourseOverride, getGuidePage } from '../content';
import { courseOverrides } from '../content/courses';
import { StudentProfileModal } from '../components/StudentProfileModal/StudentProfileModal';
import { trackEvent } from '../lib/analytics';

vi.mock('@vercel/analytics', () => ({
  track: vi.fn(),
}));

describe('Catalogo de cursos', () => {
  it('tem os 14 cursos oficiais, sete da FT e sete da FCA, com ids unicos', () => {
    expect(COURSES).toHaveLength(14);
    expect(new Set(COURSES.map((course) => course.id)).size).toBe(14);
    expect(getCoursesByCampus('ft')).toHaveLength(7);
    expect(getCoursesByCampus('fca')).toHaveLength(7);
    expect(CAMPUSES.map((campus) => campus.id)).toEqual(['ft', 'fca']);
  });

  it('todo curso tem duracao em semestres pares', () => {
    COURSES.forEach((course) => {
      expect(course.durationSemesters % 2).toBe(0);
      expect(course.durationSemesters).toBeGreaterThanOrEqual(6);
    });
  });

  it('a fase deriva do ano e da duracao do curso', () => {
    expect(computeJourneyStageFromYear(1, 'bsi')).toBe('calouro');
    expect(computeJourneyStageFromYear(3, 'bsi')).toBe('meio');
    expect(computeJourneyStageFromYear(4, 'bsi')).toBe('formando');
    expect(computeJourneyStageFromYear(2, 'tads')).toBe('meio');
    expect(computeJourneyStageFromYear(3, 'tads')).toBe('formando');
    expect(computeJourneyStageFromYear(4, 'tads')).toBe('formando');
    expect(getCourseYears('tads')).toBe(3);
    expect(getCourseMaxProfileYears('tads')).toBe(4);
    expect(getCourseYears('eng-producao')).toBe(5);
    expect(computeJourneyStageFromYear(4, 'eng-producao')).toBe('meio');
    expect(computeJourneyStageFromYear(5, 'eng-producao')).toBe('formando');
    expect(getCourseYears('eng-ambiental')).toBe(6);
    expect(getCourseYears('eng-transportes')).toBe(6);
    expect(getCourseYears('saneamento-ambiental')).toBe(3);
    expect(getCourseYears('ia-ciencia-dados')).toBe(4);
    expect(getCourseYears('nutricao')).toBe(5);
    expect(getCourseYears('relacoes-internacionais')).toBe(4);
  });

  it('migra silenciosamente cookies antigos dos cursos extintos de Gestao da FCA', () => {
    expect(parsePreferencesCookie(JSON.stringify({ course: 'gestao-agronegocio', year: 3 }))).toEqual({
      course: 'administracao',
      year: 3,
    });
    expect(parsePreferencesCookie(JSON.stringify({ course: 'gestao-comercio-internacional', year: 2 }))).toEqual({
      course: 'administracao',
      year: 2,
    });
    expect(parsePreferencesCookie(JSON.stringify({ course: 'gestao-politicas-publicas', year: 4 }))).toEqual({
      course: 'adm-publica',
      year: 4,
    });
  });
});

describe('Cookie de preferencias', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('ignora campos invalidos ou adulterados', () => {
    const prefs = parsePreferencesCookie(
      encodeURIComponent(JSON.stringify({ course: 'medicina', year: -1, fontSize: 'large', vlibras: 'sim' }))
    );
    expect(prefs).toEqual({ fontSize: 'large' });
    expect(parsePreferencesCookie('nao-e-json')).toEqual({});
    expect(isCourseId('nutricao')).toBe(true);
  });

  it('grava o cookie com expiracao de um ano e SameSite Lax', () => {
    const setter = vi.spyOn(document, 'cookie', 'set');
    writePreferencesCookie({ course: 'nutricao', year: 2 });
    const written = setter.mock.calls[0][0] as string;
    expect(written.startsWith(`${PREFS_COOKIE}=`)).toBe(true);
    expect(written).toContain('Max-Age=31536000');
    expect(written).toContain('SameSite=Lax');
    expect(written).toContain('Path=/');
    setter.mockRestore();
    expect(readPreferencesCookie()).toEqual({ course: 'nutricao', year: 2 });
  });

  it('migra as preferencias antigas do localStorage uma unica vez', () => {
    localStorage.setItem(STORAGE_KEYS.ACCESSIBILITY_FONT, 'extralarge');
    localStorage.setItem(STORAGE_KEYS.ACCESSIBILITY_VLIBRAS, 'true');
    localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify({ course: 'tads', year: 2, semester: 4, stage: 'meio' }));

    const prefs = migrateLegacyPreferences();
    expect(prefs).toEqual({ course: 'tads', year: 2, semester: 4, fontSize: 'extralarge', vlibras: true });
    expect(readPreferencesCookie()).toEqual(prefs);
    expect(localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.ACCESSIBILITY_FONT)).toBeNull();
  });
});

describe('Conteudo por curso com fallback', () => {
  it('curso sem ajuste recebe exatamente o conteudo base', () => {
    COURSES.forEach((course) => {
      expect(getGuidePage('campus', course.id)).toBe(getGuidePage('campus'));
    });
  });

  it('o ajuste substitui, oculta e acrescenta secoes sem alterar a base', () => {
    const base = getGuidePage('calouros');
    const [first, second] = base.sections;
    const page = applyCourseOverride(base, {
      header: { title: 'Guia do Calouro de Nutrição' },
      hiddenSections: [second.id],
      sections: [
        { ...first, title: 'Titulo do curso' },
        { id: 'secao-do-curso', frame: 'card', title: 'Secao exclusiva', blocks: [] },
      ],
    });

    expect(page.header.title).toBe('Guia do Calouro de Nutrição');
    expect(page.header.description).toBe(base.header.description);
    expect(page.sections[0].title).toBe('Titulo do curso');
    expect(page.sections.some((section) => section.id === second.id)).toBe(false);
    expect(page.sections[page.sections.length - 1].id).toBe('secao-do-curso');
    expect(base.sections[0].title).toBe(first.title);
    expect(base.sections).toHaveLength(page.sections.length);
  });

  it('getGuidePage aplica o ajuste registrado para o curso', () => {
    courseOverrides.nutricao = { campus: { header: { title: 'Campus para Nutrição' } } };
    try {
      expect(getGuidePage('campus', 'nutricao').header.title).toBe('Campus para Nutrição');
      expect(getGuidePage('campus', 'bsi').header.title).toBe(getGuidePage('campus').header.title);
    } finally {
      delete courseOverrides.nutricao;
    }
  });
});

describe('Seletor de campus e curso', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('filtra os cursos pelo campus e salva so o curso no cookie', () => {
    render(
      <PreferencesProvider>
        <StudentProfileModal isOpen onClose={() => {}} />
      </PreferencesProvider>
    );

    expect(screen.getByText('Sistemas de Informação')).toBeDefined();
    expect(screen.queryByText('Nutrição')).toBeNull();

    fireEvent.click(screen.getByRole('radio', { name: /FCA/ }));
    expect(screen.queryByText('Sistemas de Informação')).toBeNull();
    fireEvent.click(screen.getByRole('radio', { name: /Engenharia de Produção/ }));
    expect(screen.getByText('5º Ano')).toBeDefined();

    fireEvent.click(screen.getByText('5º Ano'));
    fireEvent.click(screen.getByText('Salvar Preferência'));

    const stored = readPreferencesCookie();
    expect(stored.course).toBe('eng-producao');
    expect(stored.year).toBe(5);
    expect(JSON.stringify(stored)).not.toContain('fca');
  });

  it('oferece o 4o Ano em TADS para turmas de catalogos anteriores a 2026 e persiste no cookie', () => {
    render(
      <PreferencesProvider>
        <StudentProfileModal isOpen onClose={() => {}} />
      </PreferencesProvider>
    );

    fireEvent.click(screen.getByRole('radio', { name: /TADS/ }));
    expect(screen.getByText('4º Ano')).toBeDefined();
    expect(screen.getByText(/turmas 2024 e 2025/i)).toBeDefined();

    fireEvent.click(screen.getByText('4º Ano'));
    fireEvent.click(screen.getByText('Salvar Preferência'));

    const stored = readPreferencesCookie();
    expect(stored.course).toBe('tads');
    expect(stored.year).toBe(4);
  });
});

describe('Telemetria com curso', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Object.defineProperty(navigator, 'sendBeacon', { value: vi.fn(() => true), configurable: true });
  });

  it('acrescenta o curso do cookie aos eventos do Vercel Analytics', () => {
    writePreferencesCookie({ course: 'administracao' });
    trackEvent({
      topicId: 'topico',
      topicTitle: 'Topico',
      dwellTimeSeconds: 5,
      isMobile: false,
      scrollDepthPct: 50,
      interacted: false,
    });
    expect(track).toHaveBeenCalledWith('topic_view', expect.objectContaining({ course: 'administracao' }));
  });

  it('mantem o curso explicito do evento quando informado', () => {
    writePreferencesCookie({ course: 'administracao' });
    trackEvent({
      topicId: 'topico',
      topicTitle: 'Topico',
      dwellTimeSeconds: 5,
      isMobile: false,
      scrollDepthPct: 50,
      interacted: false,
      course: 'bsi',
    });
    expect(track).toHaveBeenCalledWith('topic_view', expect.objectContaining({ course: 'bsi' }));
  });
});
