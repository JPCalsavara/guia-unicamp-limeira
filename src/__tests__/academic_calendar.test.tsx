import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { AcademicCalendar } from '../components/AcademicCalendar/AcademicCalendar';
import {
  canonicalAcademicResources,
  dacCalendarEventsData,
  dacCalendarSnapshot,
  getEventCountdown,
} from '../data/academicCalendar';
import * as calendarModule from '../modules/calendar';
import uiText from '../content/ui/academicCalendar.json';

describe('Calendário Acadêmico SaaS sincronizado da DAC (FT e FCA)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('deve conter snapshot oficial DAC para 2026 e 2027 sem violações da ADR 0001', () => {
    expect(dacCalendarSnapshot.years).toEqual([2026, 2027]);
    expect(dacCalendarEventsData.length).toBeGreaterThanOrEqual(100);

    const forbidden = /[()—–]|[\u{1F300}-\u{1FAFF}]/u;
    expect(JSON.stringify(uiText)).not.toMatch(forbidden);

    dacCalendarEventsData.forEach((event) => {
      expect(event.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(event.endDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(event.shortTitle).not.toMatch(forbidden);
      expect(event.description).not.toMatch(forbidden);
      expect(event.officialUrl).toContain('dac.unicamp.br');
    });

    canonicalAcademicResources.forEach((res) => {
      expect(res.url).toContain('dac.unicamp.br');
    });
  });

  it('deve abrir na visão Semestre com selo de sincronização DAC, 6 mini-calendários e sub-sidebar', () => {
    render(<AcademicCalendar referenceDateOverride="2026-02-10" />);

    expect(screen.getByText(/Sincronizado da DAC em/)).toBeDefined();
    expect(screen.getByText('Calendário Oficial DAC')).toBeDefined();
    expect(screen.getByRole('button', { name: '1º Semestre' }).getAttribute('aria-pressed')).toBe('true');

    // Mini-calendarios do 1o semestre (Janeiro a Junho)
    expect(screen.getByRole('button', { name: /Janeiro/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Fevereiro/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Junho/ })).toBeDefined();
    expect(screen.queryByRole('button', { name: /Dezembro/ })).toBeNull();

    // Sub-sidebar com data exata e contagem regressiva ("Amanhã" para 11 Fev a partir de 10 Fev)
    const sidebar = screen.getByLabelText('Eventos');
    expect(within(sidebar).getByText('11 a 13 Fev')).toBeDefined();
    expect(within(sidebar).getAllByText('Amanhã').length).toBeGreaterThan(0);
  });

  it('deve alternar entre 1º Semestre, 2º Semestre, Verão e ano 2027', () => {
    render(<AcademicCalendar referenceDateOverride="2026-02-10" />);

    fireEvent.click(screen.getByRole('button', { name: '2º Semestre' }));
    expect(screen.getByRole('button', { name: /Setembro/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Dezembro/ })).toBeDefined();
    const sidebar = screen.getByLabelText('Eventos');
    expect(within(sidebar).getByText('Feriado de Limeira · Sem aulas')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: '2027' }));
    expect(within(sidebar).getByText('15 Set')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Verão' }));
    expect(within(sidebar).getByText('Início aulas · Verão')).toBeDefined();
  });

  it('deve alternar para a visão Mês com pílulas nos dias exatos e visão Ano com 12 meses', () => {
    render(<AcademicCalendar referenceDateOverride="2026-02-10" />);

    fireEvent.click(screen.getByRole('button', { name: 'Mês' }));
    expect(screen.getByText('Fevereiro 2026')).toBeDefined();
    expect(screen.getByText('Dom')).toBeDefined();
    expect(screen.getByText('Sáb')).toBeDefined();

    fireEvent.click(screen.getByLabelText('Próximo mês'));
    expect(screen.getByText('Março 2026')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Ano' }));
    expect(screen.getByRole('button', { name: /Janeiro/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Dezembro/ })).toBeDefined();
  });

  it('deve expandir prazos administrativos ao ativar Ver calendário completo DAC', () => {
    render(<AcademicCalendar referenceDateOverride="2026-02-10" />);

    const sidebar = screen.getByLabelText('Eventos');
    const initialCount = within(sidebar).getAllByRole('button').length;

    const toggle = screen.getByLabelText('Ver calendário completo DAC');
    fireEvent.click(toggle);

    const expandedCount = within(sidebar).getAllByRole('button').length;
    expect(expandedCount).toBeGreaterThan(initialCount);
  });

  it('deve filtrar por busca sem acento e por unidade FT vs FCA', () => {
    render(<AcademicCalendar referenceDateOverride="2026-02-10" />);

    const sidebar = screen.getByLabelText('Eventos');
    fireEvent.click(screen.getByRole('button', { name: 'FT' }));
    expect(within(sidebar).queryByText('Estágios · Área da Saúde')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'FCA' }));
    expect(within(sidebar).getByText('Estágios · Área da Saúde')).toBeDefined();

    fireEvent.change(
      screen.getByLabelText('Filtrar eventos do calendário acadêmico por palavra-chave'),
      { target: { value: 'alteracao' } },
    );
    expect(within(sidebar).getByText('Alteração de Matrícula')).toBeDefined();
  });

  it('deve exportar arquivo .ics com datas exatas em lote e individualmente', () => {
    const downloadSpy = vi
      .spyOn(calendarModule, 'downloadIcsFile')
      .mockImplementation(() => {});

    render(
      <AcademicCalendar defaultCourseId="tads" referenceDateOverride="2026-02-10" />,
    );

    fireEvent.click(
      screen.getByLabelText('Exportar todos os eventos filtrados em arquivo de agenda .ics'),
    );
    expect(downloadSpy).toHaveBeenCalledTimes(1);
    const [batchIcs, batchName] = downloadSpy.mock.calls[0];
    expect(batchName).toBe('calendario-dac-2026-tads.ics');
    expect(batchIcs).toContain('DTSTART;VALUE=DATE:20260211');
    expect(batchIcs).toContain('DTEND;VALUE=DATE:20260214');

    const sidebar = screen.getByLabelText('Eventos');
    fireEvent.click(within(sidebar).getByText('Alteração de Matrícula'));

    fireEvent.click(
      screen.getByLabelText('Adicionar Alteração de Matrícula à sua agenda pessoal'),
    );
    expect(downloadSpy).toHaveBeenCalledTimes(2);
    const [singleIcs] = downloadSpy.mock.calls[1];
    expect(singleIcs).toContain('DTSTART;VALUE=DATE:20260211');
    expect(singleIcs).toContain('dac.unicamp.br/portal/calendario/2026/graduacao/aluno');
  });

  it('deve calcular contagem regressiva corretamente para hoje, em andamento, futuro e passado', () => {
    expect(
      getEventCountdown({ startDate: '2026-02-23', endDate: '2026-02-23' }, '2026-02-23').label,
    ).toBe('Hoje');
    expect(
      getEventCountdown({ startDate: '2026-02-11', endDate: '2026-02-13' }, '2026-02-12').label,
    ).toBe('Em andamento · falta 1 d');
    expect(
      getEventCountdown({ startDate: '2026-02-23', endDate: '2026-02-23' }, '2026-02-18').label,
    ).toBe('em 5 dias');
    expect(
      getEventCountdown({ startDate: '2026-02-11', endDate: '2026-02-13' }, '2026-02-16').label,
    ).toBe('há 3 dias');
  });
});
