import { describe, it, expect } from 'vitest';
import {
  buildDacCalendarIcsEvents,
  buildMilestoneIcsEvents,
  escapeIcsText,
  foldIcsLine,
  generateIcsCalendar,
} from '../modules/calendar/icsGenerator';
import {
  parseDacCalendarHtml,
  parseDacDateExpression,
  sanitizeAdr0001Text,
} from '../modules/calendar/dacParser';
import { academicMilestonesData } from '../data/academicCalendar';

describe('Modulo puro RFC 5545 de geracao iCalendar (.ics)', () => {
  it('deve escapar corretamente caracteres reservados RFC 5545', () => {
    const raw = 'Matrícula; turma A, bloco B\\C\nLinha 2\r\nLinha 3';
    expect(escapeIcsText(raw)).toBe('Matrícula\\; turma A\\, bloco B\\\\C\\nLinha 2\\nLinha 3');
  });

  it('deve dobrar linhas acima de 75 octetos UTF-8 sem corromper acentos', () => {
    const longLine = `SUMMARY:${'Atenção à matrícula regular na Unicamp Limeira · '.repeat(3)}`;
    const folded = foldIcsLine(longLine);
    const parts = folded.split('\r\n');
    expect(parts.length).toBeGreaterThan(1);

    const encoder = new TextEncoder();
    parts.forEach((part, index) => {
      expect(encoder.encode(part).length).toBeLessThanOrEqual(75);
      if (index > 0) {
        expect(part.startsWith(' ')).toBe(true);
      }
    });

    const unfolded = parts.map((p, idx) => (idx === 0 ? p : p.slice(1))).join('');
    expect(unfolded).toBe(longLine);
  });

  it('deve gerar VCALENDAR valido para eventos de dia inteiro com terminacao CRLF', () => {
    const ics = generateIcsCalendar(
      [
        {
          uid: 'teste-1@guia-unicamp-limeira',
          summary: 'Matrícula Regular',
          description: 'Conferir data no e-DAC.',
          url: 'https://www.dac.unicamp.br/portal/calendario',
          start: { year: 2027, month: 1, day: 1 },
          allDay: true,
          categories: ['Matrícula'],
        },
      ],
      {
        calName: 'Calendário Unicamp Limeira',
        dtstamp: new Date(Date.UTC(2026, 11, 27, 18, 0, 0)),
      },
    );

    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('DTSTART;VALUE=DATE:20270101\r\n');
    expect(ics).toContain('DTEND;VALUE=DATE:20270102\r\n');
    expect(ics).not.toContain('BEGIN:VTIMEZONE');
  });

  it('deve incluir VTIMEZONE America/Sao_Paulo e RRULE em eventos com horario para reuso no planejador', () => {
    const ics = generateIcsCalendar(
      [
        {
          uid: 'si100-turma-a@guia-unicamp-limeira',
          summary: 'SI100 · Algoritmos e Programação',
          description: 'Turma A · Sala LP01',
          location: 'FT · Sala LP01',
          start: { year: 2027, month: 3, day: 1, hour: 19, minute: 0 },
          end: { year: 2027, month: 3, day: 1, hour: 21, minute: 0 },
          allDay: false,
          rrule: 'FREQ=WEEKLY;BYDAY=MO,WE;COUNT=30',
        },
      ],
      { dtstamp: new Date(Date.UTC(2026, 11, 27, 18, 0, 0)) },
    );

    expect(ics).toContain('BEGIN:VTIMEZONE\r\n');
    expect(ics).toContain('TZID:America/Sao_Paulo\r\n');
    expect(ics).toContain('DTSTART;TZID=America/Sao_Paulo:20270301T190000\r\n');
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=MO,WE;COUNT=30\r\n');
  });

  it('deve gerar DTEND exclusivo RFC 5545 para eventos oficiais multi-dia da DAC', () => {
    const events = buildDacCalendarIcsEvents(
      [
        {
          id: 'dac-2026-02-09',
          shortTitle: 'Alteração de Matrícula',
          description: 'Alteração de Matrícula em disciplina do 1º período letivo de 2026 no e-DAC.',
          categoryLabel: 'Matrícula',
          startDate: '2026-02-11',
          endDate: '2026-02-13',
          officialUrl: 'https://www.dac.unicamp.br/portal/calendario/2026/graduacao/aluno',
        },
      ],
      { contextLabel: 'TADS · FT', syncedAt: '27/12/2026' },
    );

    expect(events).toHaveLength(1);
    expect(events[0].start).toEqual({ year: 2026, month: 2, day: 11 });
    expect(events[0].end).toEqual({ year: 2026, month: 2, day: 14 });
    expect(events[0].summary).toBe('Alteração de Matrícula · TADS · FT');
    expect(events[0].description).toContain('27/12/2026');
  });

  it('deve converter marcos academicos tipicos com aviso DAC', () => {
    const ensalamentoFt = academicMilestonesData.find((m) => m.id === 'ensalamento-ft');
    expect(ensalamentoFt).toBeDefined();

    const events = buildMilestoneIcsEvents([ensalamentoFt!], {
      referenceYear: 2026,
      referenceMonth: 6,
      contextLabel: 'BSI · FT',
    });

    expect(events).toHaveLength(2);
    expect(events[0].start).toEqual({ year: 2027, month: 2, day: 1 });
    expect(events[1].start).toEqual({ year: 2026, month: 7, day: 1 });
  });
});

describe('Parser puro do HTML oficial do Calendario da DAC', () => {
  it('deve interpretar datas unicas, intervalos no mesmo mes e intervalos entre meses', () => {
    expect(parseDacDateExpression('23', 2026, 2)).toEqual({
      startDate: '2026-02-23',
      endDate: '2026-02-23',
    });
    expect(parseDacDateExpression('11 a 13', 2026, 2)).toEqual({
      startDate: '2026-02-11',
      endDate: '2026-02-13',
    });
    expect(parseDacDateExpression('23 a 27.04', 2026, 2)).toEqual({
      startDate: '2026-02-23',
      endDate: '2026-04-27',
    });
  });

  it('deve extrair eventos ignorando blocos do ano seguinte e campi fora de Limeira', () => {
    const sampleHtml = `
      <table>
        <tr><td>Fevereiro de 2026</td></tr>
        <tr><td>02</td><td>Início das aulas das disciplinas de clínica da Faculdade de Odontologia de Piracicaba.</td></tr>
        <tr><td>Início das Atividades de Estágios e Atividades Práticas Supervisionadas da Área da Saúde.</td></tr>
        <tr><td>11 a 13</td><td>Alteração de Matrícula em disciplina do 1º período letivo de 2026 no e-DAC.</td></tr>
        <tr><td>Setembro de 2026</td></tr>
        <tr><td>14 a 15</td><td>Não haverá atividades no Campus de Limeira.</td></tr>
        <tr><td>Janeiro de 2027</td></tr>
        <tr><td>01</td><td>Confraternização Universal.</td></tr>
      </table>
    `;

    const parsed = parseDacCalendarHtml(
      sampleHtml,
      2026,
      'https://www.dac.unicamp.br/portal/calendario/2026/graduacao/aluno',
    );

    expect(parsed).toHaveLength(3);
    expect(parsed[0].campusScope).toBe('fca');
    expect(parsed[0].courseSlugs).toEqual(['nutricao', 'ciencias-esporte']);
    expect(parsed[0].startDate).toBe('2026-02-02');
    expect(parsed[1].shortTitle).toBe('Alteração de Matrícula');
    expect(parsed[1].dateLabel).toBe('11 a 13 Fev');
    expect(parsed[2].shortTitle).toBe('Feriado de Limeira · Sem aulas');
    expect(parsed[2].category).toBe('feriados');
  });

  it('deve remover pontuacao proibida pela ADR 0001 ao sanitizar textos', () => {
    expect(sanitizeAdr0001Text('Matrícula (1º semestre) — e-DAC')).toBe(
      'Matrícula, 1º semestre · e-DAC',
    );
  });
});
