import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CurriculumGrids } from '../components/CurriculumGrids/CurriculumGrids';
import { PreferencesProvider } from '../modules/preferences';
import { writePreferencesCookie } from '../modules/preferences/prefsCookie';
import {
  CURRICULA_LIST,
  CURRICULUM_COURSE_IDS,
  getCourseCurriculum,
  inferDefaultVersionId,
} from '../data/curricula';
import { bsiCurriculumData, tadsCurriculumData } from '../data/academic';

function renderWithPrefs(ui: React.ReactElement) {
  return render(<PreferencesProvider>{ui}</PreferencesProvider>);
}

describe('Dados estruturados das grades curriculares da FT e da FCA', () => {
  it('cobre todos os catorze cursos da FT e da FCA com soma exata de creditos por semestre', () => {
    expect(CURRICULUM_COURSE_IDS).toHaveLength(14);
    CURRICULA_LIST.forEach((curriculum) => {
      expect(curriculum.versoes.length).toBeGreaterThanOrEqual(1);
      curriculum.janelaAnosIngresso.forEach((year) => {
        const versionId = curriculum.catalogoPorAno[String(year)];
        expect(versionId).toBeTruthy();
        expect(curriculum.versoes.some((v) => v.id === versionId)).toBe(true);
      });
      curriculum.versoes.forEach((version) => {
        version.semestres.forEach((semester) => {
          const sum = semester.disciplinas.reduce((acc, d) => acc + d.creditos, 0);
          expect(sum).toBe(semester.totalCreditos);
        });
      });
    });
  });

  it('deriva bsiCurriculumData e tadsCurriculumData da fonte unica atualizada', () => {
    expect(bsiCurriculumData).toHaveLength(8);
    const bsiCodes = bsiCurriculumData.flatMap((s) => s.subjects.map((d) => d.code));
    expect(bsiCodes).toContain('SI203');
    expect(bsiCodes).toContain('SI919');
    expect(bsiCodes).not.toContain('SI200');

    expect(tadsCurriculumData).toHaveLength(6);
    const tadsCodes = tadsCurriculumData.flatMap((s) => s.subjects.map((d) => d.code));
    expect(tadsCodes).toContain('SI503');
    expect(tadsCodes).not.toContain('EB101');
  });

  it('estima corretamente o catalogo pelo ano relativo do perfil', () => {
    const tads = getCourseCurriculum('tads');
    expect(inferDefaultVersionId(tads, 1, 2026)).toBe('cat-2026');
    expect(inferDefaultVersionId(tads, 2, 2026)).toBe('cat-2023-2025');
    expect(inferDefaultVersionId(tads, 3, 2026)).toBe('cat-2023-2025');
    expect(inferDefaultVersionId(tads, null, 2026)).toBe('cat-2026');

    const ea = getCourseCurriculum('eng-ambiental');
    expect(inferDefaultVersionId(ea, 5, 2026)).toBe('cat-2020-2022');
    expect(inferDefaultVersionId(ea, 4, 2026)).toBe('cat-2023');
    expect(inferDefaultVersionId(ea, 1, 2026)).toBe('cat-2024-2026');
  });
});

describe('Componente CurriculumGrids', () => {
  beforeEach(() => {
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
    localStorage.clear();
  });

  it('permite alternar entre os sete cursos da FT e entre versoes de catalogo em TADS', () => {
    renderWithPrefs(<CurriculumGrids />);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(7);

    fireEvent.click(screen.getByRole('tab', { name: /TADS/i }));
    // Versao padrao sem perfil: Turma 2026 com 6 semestres e SI503
    expect(screen.getByText('SI503')).toBeDefined();
    expect(screen.queryByText('EB101')).toBeNull();

    // Troca para Turmas 2023 a 2025 com 7 semestres e EB101
    fireEvent.click(screen.getByRole('button', { name: /Turmas 2023 a 2025/i }));
    expect(screen.getByText('EB101')).toBeDefined();
    expect(screen.getByText('7º Semestre')).toBeDefined();
  });

  it('expande detalhes da disciplina com pre requisitos, vetor, ementa e links oficiais DAC', () => {
    renderWithPrefs(<CurriculumGrids courseId="tads" />);

    const trigger = screen.getByRole('button', { name: /Expandir detalhes da disciplina SI503/i });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    const scheduleLink = screen.getByRole('link', { name: /Caderno de Horários DAC/i });
    expect(scheduleLink.getAttribute('href')).toContain('/S/G/FT/SI503');
    expect(scheduleLink.getAttribute('target')).toBe('_blank');

    const catalogLink = screen.getByRole('link', { name: /Ementa no Catálogo DAC/i });
    expect(catalogLink.getAttribute('href')).toContain('catalogo2026');

    const vectorTrigger = screen.getByRole('button', { name: /Ver significado das siglas do vetor semanal/i });
    fireEvent.mouseEnter(vectorTrigger.parentElement!);
    expect(screen.getByRole('tooltip')).toBeDefined();
    expect(screen.getByText('Significado do vetor semanal DAC')).toBeDefined();
    expect(screen.getByText('Prática de Extensão')).toBeDefined();
    expect(screen.getByText('Orientação de Extensão')).toBeDefined();
  });

  it('permite alternar enfases no curso de IA e Ciencia de Dados', () => {
    renderWithPrefs(<CurriculumGrids courseId="ia-ciencia-dados" />);

    expect(screen.queryByRole('tablist')).toBeNull();
    const ciButton = screen.getByRole('button', { name: /Cidades Inteligentes e Sustentáveis/i });
    fireEvent.click(ciButton);
    expect(ciButton.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText(/218 créditos/i)).toBeDefined();
  });

  it('pre seleciona catalogo do ano do perfil para FT e FCA e usa unidade FCA no Caderno de Horarios', () => {
    writePreferencesCookie({ course: 'tads', year: 3 });
    const { unmount } = renderWithPrefs(<CurriculumGrids />);
    const oldTadsBtn = screen.getByRole('button', { name: /Turmas 2023 a 2025/i });
    expect(oldTadsBtn.getAttribute('aria-pressed')).toBe('true');
    unmount();

    writePreferencesCookie({ course: 'nutricao', year: 1 });
    renderWithPrefs(<CurriculumGrids />);
    const fcaCampusBtn = screen.getByRole('button', { name: /FCA · Faculdade de Ciências Aplicadas/i });
    expect(fcaCampusBtn.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('10º Semestre')).toBeDefined();

    fireEvent.click(screen.getByRole('tab', { name: /^Administração/i }));
    const trigger = screen.getByRole('button', { name: /Expandir detalhes da disciplina GL828/i });
    fireEvent.click(trigger);
    const scheduleLink = screen.getByRole('link', { name: /Caderno de Horários DAC/i });
    expect(scheduleLink.getAttribute('href')).toContain('/S/G/FCA/GL828');
  });
});
