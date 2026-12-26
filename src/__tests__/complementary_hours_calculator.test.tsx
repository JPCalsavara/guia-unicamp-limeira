import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  COMPLEMENTARY_COURSES,
  evaluateComplementaryHours,
  getComplementaryConfig,
  hasComplementaryConfig,
  type ActivityEntry,
} from '@/data/complementaryHours';
import { ComplementaryHoursCalculator } from '@/components/ComplementaryHoursCalculator/ComplementaryHoursCalculator';
import { PreferencesProvider } from '@/modules/preferences';
import { writePreferencesCookie } from '@/modules/preferences/prefsCookie';

const STORAGE_KEY = 'ft_complementary_hours_v1';

function renderWithPreferences(ui: React.ReactElement) {
  return render(<PreferencesProvider>{ui}</PreferencesProvider>);
}

describe('Motor de calculo de horas complementares', () => {
  it('mapeia os 6 cursos da FT com normativas publicadas', () => {
    expect(COMPLEMENTARY_COURSES.map((c) => c.courseId)).toEqual([
      'bsi',
      'tads',
      'eng-ambiental',
      'saneamento-ambiental',
      'eng-transportes',
      'eng-telecomunicacoes',
    ]);
    expect(hasComplementaryConfig('bsi')).toBe(true);
    expect(hasComplementaryConfig('ia-ciencia-dados')).toBe(false);
    expect(hasComplementaryConfig('nutricao')).toBe(false);
  });

  it('aplica teto semestral de 40h e teto total de 120h em cursos online na SI920', () => {
    const bsi = getComplementaryConfig('bsi');
    const si920 = bsi.regimes.find((r) => r.id === 'bsi-si920')!;

    const entries: ActivityEntry[] = [
      { id: '1', categoryId: 'cursos-extracurriculares', title: 'Curso A', rawHours: 30, semester: '2025-1' },
      { id: '2', categoryId: 'cursos-extracurriculares', title: 'Curso B', rawHours: 25, semester: '2025-1' },
      { id: '3', categoryId: 'cursos-extracurriculares', title: 'Curso C', rawHours: 40, semester: '2025-2' },
      { id: '4', categoryId: 'cursos-extracurriculares', title: 'Curso D', rawHours: 40, semester: '2026-1' },
      { id: '5', categoryId: 'cursos-extracurriculares', title: 'Curso E', rawHours: 30, semester: '2026-2' },
    ];

    const result = evaluateComplementaryHours(si920, entries);

    // 2025-1: 30 + 10 (teto 40h/sem) = 40h; 2025-2: 40h; 2026-1: 40h; 2026-2: 0h (teto total 120h)
    expect(result.totalRawHours).toBe(165);
    expect(result.totalValidHours).toBe(120);
    expect(result.totalDiscardedByCap).toBe(45);
    expect(result.remainingHours).toBe(60);
    expect(result.isComplete).toBe(false);
    expect(result.entryResults[1].validHours).toBe(10);
    expect(result.entryResults[1].capReason).toBe('semester');
    expect(result.entryResults[4].validHours).toBe(0);
    expect(result.entryResults[4].capReason).toBe('total');
  });

  it('aplica multiplicador 2x para ministrar cursos ou palestras na SI919', () => {
    const tads = getComplementaryConfig('tads');
    const si919 = tads.regimes.find((r) => r.id === 'tads-si919')!;

    const entries: ActivityEntry[] = [
      { id: '1', categoryId: 'ext-ministrar', title: 'Oficina de Git em escola publica', rawHours: 10, semester: '2026-1' },
      { id: '2', categoryId: 'ext-ministrar', title: 'Curso de logica comunitario', rawHours: 20, semester: '2026-2' },
    ];

    const result = evaluateComplementaryHours(si919, entries);
    expect(result.totalRawHours).toBe(30);
    expect(result.totalAfterMultiplierHours).toBe(60);
    expect(result.totalValidHours).toBe(60);
    expect(result.remainingHours).toBe(0);
    expect(result.isComplete).toBe(true);
  });

  it('exige no minimo 3 categorias distintas para concluir TT915 em Telecom', () => {
    const et = getComplementaryConfig('eng-telecomunicacoes');
    const tt915 = et.regimes.find((r) => r.id === 'et-tt915')!;

    const twoCategories: ActivityEntry[] = [
      { id: '1', categoryId: 'tt915-ic', title: 'Iniciacao Cientifica', rawHours: 80, semester: '2025-1' },
      { id: '2', categoryId: 'tt915-pad', title: 'Monitoria PAD', rawHours: 40, semester: '2025-2' },
    ];

    const partial = evaluateComplementaryHours(tt915, twoCategories);
    expect(partial.totalValidHours).toBe(120);
    expect(partial.remainingHours).toBe(0);
    expect(partial.distinctCategoriesCount).toBe(2);
    expect(partial.meetsDiversityRequirement).toBe(false);
    expect(partial.isComplete).toBe(false);

    const threeCategories: ActivityEntry[] = [
      ...twoCategories,
      { id: '3', categoryId: 'tt915-premiacao', title: 'Mencao honrosa', rawHours: 20, semester: '2026-1' },
    ];

    const complete = evaluateComplementaryHours(tt915, threeCategories);
    expect(complete.distinctCategoriesCount).toBe(3);
    expect(complete.meetsDiversityRequirement).toBe(true);
    expect(complete.isComplete).toBe(true);
    expect(complete.excessHours).toBe(20);
  });

  it('respeita teto semestral de 20h e teto total de 40h no estagio nao obrigatorio de EB930', () => {
    const ea = getComplementaryConfig('eng-ambiental');
    const eb930 = ea.regimes.find((r) => r.id === 'ea-eb930')!;

    const entries: ActivityEntry[] = [
      { id: '1', categoryId: 'ea-estagio-nao-obr', title: 'Estagio semestre 1', rawHours: 30, semester: '2025-1' },
      { id: '2', categoryId: 'ea-estagio-nao-obr', title: 'Estagio semestre 2', rawHours: 25, semester: '2025-2' },
      { id: '3', categoryId: 'ea-estagio-nao-obr', title: 'Estagio semestre 3', rawHours: 15, semester: '2026-1' },
    ];

    const result = evaluateComplementaryHours(eb930, entries);
    expect(result.entryResults[0].validHours).toBe(20);
    expect(result.entryResults[1].validHours).toBe(20);
    expect(result.entryResults[2].validHours).toBe(0);
    expect(result.totalValidHours).toBe(40);
    expect(result.totalDiscardedByCap).toBe(30);
    expect(result.remainingHours).toBe(20);
  });
});

describe('Componente ComplementaryHoursCalculator', () => {
  beforeEach(() => {
    window.localStorage.clear();
    writePreferencesCookie({ course: 'bsi', year: 2 });
  });

  it('adiciona, persiste no localStorage e remove certificados atualizando o progresso', () => {
    renderWithPreferences(<ComplementaryHoursCalculator />);

    expect(screen.getByRole('tablist')).toBeDefined();

    const titleInput = screen.getByLabelText(/Descrição da atividade/i);
    const hoursInput = screen.getByLabelText(/Horas do comprovante/i);
    const submitBtn = screen.getByRole('button', { name: /Adicionar à simulação/i });

    fireEvent.change(titleInput, { target: { value: 'Projeto PIBIC de IA' } });
    fireEvent.change(hoursInput, { target: { value: '90' } });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Projeto PIBIC de IA')).toBeDefined();
    expect(screen.getByText(/Faltam 90h válidas para completar SI920/i)).toBeDefined();

    const savedRaw = window.localStorage.getItem(STORAGE_KEY);
    expect(savedRaw).not.toBeNull();
    expect(savedRaw).toContain('Projeto PIBIC de IA');

    const removeBtn = screen.getByRole('button', { name: /Remover atividade Projeto PIBIC de IA/i });
    fireEvent.click(removeBtn);

    expect(screen.queryByText('Projeto PIBIC de IA')).toBeNull();
    expect(screen.getByText(/Nenhum certificado lançado ainda/i)).toBeDefined();
  });

  it('mostra erro de validacao ao enviar formulario vazio ou com horas invalidas', () => {
    renderWithPreferences(<ComplementaryHoursCalculator />);

    fireEvent.click(screen.getByRole('button', { name: /Adicionar à simulação/i }));
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('Informe uma descrição');
  });

  it('oculta abas de curso quando courseId fixo e passado', () => {
    renderWithPreferences(<ComplementaryHoursCalculator courseId="eng-ambiental" />);

    expect(screen.queryByRole('tablist')).toBeNull();
    expect(screen.getByText(/Calculadora de Horas Complementares de Engenharia Ambiental/i)).toBeDefined();
    expect(screen.getByRole('button', { name: /EB930/i })).toBeDefined();
    expect(screen.getByRole('button', { name: /EB928/i })).toBeDefined();
  });

  it('exibe aviso informativo quando o perfil salvo e um curso sem normativa mapeada', () => {
    writePreferencesCookie({ course: 'nutricao', year: 1 });
    renderWithPreferences(<ComplementaryHoursCalculator />);

    const status = screen.getByRole('status');
    expect(status.textContent).toContain('Nutrição');
  });
});
