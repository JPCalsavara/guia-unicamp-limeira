// Modulo puro RFC 5545 para geracao de arquivos iCalendar (.ics).
// Compartilhado entre o Calendario Academico (#50) e o Planejador de Horarios (#130).

export const DEFAULT_ICS_TIMEZONE = 'America/Sao_Paulo';
export const DEFAULT_ICS_PROD_ID = '-//Guia Unicamp Limeira//Calendario Academico//PT-BR';

export interface IcsDateParts {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  second?: number;
}

export interface IcsEventInput {
  uid: string;
  summary: string;
  description: string;
  url?: string;
  location?: string;
  start: IcsDateParts;
  end?: IcsDateParts;
  allDay?: boolean;
  categories?: string[];
  rrule?: string;
}

export interface IcsCalendarOptions {
  prodId?: string;
  calName?: string;
  timezone?: string;
  dtstamp?: Date;
}

function pad2(value: number): string {
  return String(Math.floor(value)).padStart(2, '0');
}

function pad4(value: number): string {
  return String(Math.floor(value)).padStart(4, '0');
}

export function escapeIcsText(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

// Dobra linhas com mais de 75 octetos UTF-8 conforme RFC 5545 secao 3.1.
export function foldIcsLine(line: string, maxOctets = 75): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= maxOctets) {
    return line;
  }

  const chunks: string[] = [];
  let current = '';
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    const limit = chunks.length === 0 ? maxOctets : maxOctets - 1;
    if (currentBytes + charBytes > limit && current.length > 0) {
      chunks.push(current);
      current = char;
      currentBytes = charBytes;
    } else {
      current += char;
      currentBytes += charBytes;
    }
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks.join('\r\n ');
}

export function formatIcsDate(parts: IcsDateParts): string {
  return `${pad4(parts.year)}${pad2(parts.month)}${pad2(parts.day)}`;
}

export function formatIcsDateTime(parts: IcsDateParts): string {
  const datePart = formatIcsDate(parts);
  const hour = pad2(parts.hour ?? 0);
  const minute = pad2(parts.minute ?? 0);
  const second = pad2(parts.second ?? 0);
  return `${datePart}T${hour}${minute}${second}`;
}

export function formatIcsUtcStamp(date: Date): string {
  return (
    `${pad4(date.getUTCFullYear())}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

function nextCalendarDay(parts: IcsDateParts): IcsDateParts {
  const utc = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + 1));
  return {
    year: utc.getUTCFullYear(),
    month: utc.getUTCMonth() + 1,
    day: utc.getUTCDate(),
  };
}

function buildTimezoneBlock(timezone: string): string[] {
  if (timezone !== 'America/Sao_Paulo') {
    return [];
  }
  return [
    'BEGIN:VTIMEZONE',
    'TZID:America/Sao_Paulo',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:-0300',
    'TZOFFSETTO:-0300',
    'TZNAME:BRT',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];
}

export function generateIcsCalendar(
  events: readonly IcsEventInput[],
  options: IcsCalendarOptions = {},
): string {
  const prodId = options.prodId ?? DEFAULT_ICS_PROD_ID;
  const timezone = options.timezone ?? DEFAULT_ICS_TIMEZONE;
  const stamp = formatIcsUtcStamp(options.dtstamp ?? new Date());
  const hasTimedEvent = events.some((event) => !event.allDay);

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${prodId}`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  if (options.calName) {
    lines.push(`X-WR-CALNAME:${escapeIcsText(options.calName)}`);
  }
  lines.push(`X-WR-TIMEZONE:${timezone}`);

  if (hasTimedEvent) {
    lines.push(...buildTimezoneBlock(timezone));
  }

  for (const event of events) {
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${event.uid}`);
    lines.push(`DTSTAMP:${stamp}`);

    if (event.allDay) {
      const endParts = event.end ?? nextCalendarDay(event.start);
      lines.push(`DTSTART;VALUE=DATE:${formatIcsDate(event.start)}`);
      lines.push(`DTEND;VALUE=DATE:${formatIcsDate(endParts)}`);
    } else {
      lines.push(`DTSTART;TZID=${timezone}:${formatIcsDateTime(event.start)}`);
      if (event.end) {
        lines.push(`DTEND;TZID=${timezone}:${formatIcsDateTime(event.end)}`);
      }
    }

    lines.push(`SUMMARY:${escapeIcsText(event.summary)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(event.description)}`);

    if (event.location) {
      lines.push(`LOCATION:${escapeIcsText(event.location)}`);
    }
    if (event.url) {
      lines.push(`URL:${event.url}`);
    }
    if (event.categories && event.categories.length > 0) {
      lines.push(`CATEGORIES:${event.categories.map(escapeIcsText).join(',')}`);
    }
    if (event.rrule) {
      lines.push(`RRULE:${event.rrule}`);
    }

    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');

  return `${lines.map((line) => foldIcsLine(line)).join('\r\n')}\r\n`;
}

export interface MilestoneIcsSource {
  id: string;
  title: string;
  categoryLabel: string;
  typicalMonths: number[];
  typicalPeriod: string;
  actionGuidance: string;
  icsSummary: string;
  icsGuidance: string;
  officialUrl: string;
}

export interface MilestoneIcsOptions {
  referenceYear?: number;
  referenceMonth?: number;
  contextLabel?: string;
  disclaimerText?: string;
}

const DEFAULT_DAC_DISCLAIMER =
  'Lembrete de referência do Guia Unicamp Limeira. Confirme a data exata do semestre vigente no Calendário Escolar Oficial da DAC.';

// Escolhe o ano-alvo do mes tipico para que lembretes do ciclo atual ou proximo fiquem coerentes.
function resolveTargetYear(month: number, referenceYear: number, referenceMonth: number): number {
  return month < referenceMonth ? referenceYear + 1 : referenceYear;
}

export function buildMilestoneIcsEvents(
  milestones: readonly MilestoneIcsSource[],
  options: MilestoneIcsOptions = {},
): IcsEventInput[] {
  const now = new Date();
  const referenceYear = options.referenceYear ?? now.getFullYear();
  const referenceMonth = options.referenceMonth ?? now.getMonth() + 1;
  const disclaimer = options.disclaimerText ?? DEFAULT_DAC_DISCLAIMER;
  const events: IcsEventInput[] = [];

  for (const milestone of milestones) {
    const months = milestone.typicalMonths.length > 0 ? milestone.typicalMonths : [referenceMonth];
    const uniqueMonths = Array.from(new Set(months)).filter((m) => m >= 1 && m <= 12);

    // Quando um marco ocorre em meses consecutivos de uma mesma janela, cria 1 lembrete no mes de abertura.
    const sorted = [...uniqueMonths].sort((a, b) => a - b);
    const windowStarts: number[] = [];
    for (const month of sorted) {
      const prev = windowStarts[windowStarts.length - 1];
      const previousSelected = sorted[sorted.indexOf(month) - 1];
      if (prev === undefined || month - previousSelected > 1) {
        windowStarts.push(month);
      }
    }

    for (const month of windowStarts) {
      const year = resolveTargetYear(month, referenceYear, referenceMonth);
      const summaryBase = milestone.icsSummary || milestone.title;
      const summary = options.contextLabel
        ? `${summaryBase} · ${options.contextLabel}`
        : summaryBase;

      const descriptionLines = [
        milestone.icsGuidance || milestone.actionGuidance,
        `Época habitual: ${milestone.typicalPeriod}`,
        disclaimer,
        `Fonte oficial DAC: ${milestone.officialUrl}`,
      ];

      events.push({
        uid: `${milestone.id}-${year}-${pad2(month)}@guia-unicamp-limeira`,
        summary,
        description: descriptionLines.join('\n\n'),
        url: milestone.officialUrl,
        location: options.contextLabel ?? 'Unicamp Limeira · FT e FCA',
        start: { year, month, day: 1 },
        allDay: true,
        categories: [milestone.categoryLabel, 'Unicamp Limeira'],
      });
    }
  }

  return events;
}

export interface ExactDateIcsSource {
  id: string;
  shortTitle: string;
  description: string;
  categoryLabel: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  officialUrl: string;
}

export interface ExactDateIcsOptions {
  contextLabel?: string;
  syncedAt?: string;
}

function parseIsoDateParts(iso: string): IcsDateParts {
  const [yearStr, monthStr, dayStr] = iso.split('-');
  return {
    year: Number(yearStr),
    month: Number(monthStr),
    day: Number(dayStr),
  };
}

// Converte eventos oficiais da DAC com datas exatas para VEVENTs all-day RFC 5545.
// DTEND em eventos all-day e exclusivo na RFC 5545, por isso somamos +1 dia a endDate.
export function buildDacCalendarIcsEvents(
  items: readonly ExactDateIcsSource[],
  options: ExactDateIcsOptions = {},
): IcsEventInput[] {
  return items.map((item) => {
    const start = parseIsoDateParts(item.startDate);
    const endInclusive = parseIsoDateParts(item.endDate);
    const endExclusive = nextCalendarDay(endInclusive);
    const summary = options.contextLabel
      ? `${item.shortTitle} · ${options.contextLabel}`
      : item.shortTitle;

    const descLines = [
      item.description,
      options.syncedAt
        ? `Sincronizado do Calendário Oficial da DAC em ${options.syncedAt}. Confirme atualizações no portal oficial.`
        : 'Confirme eventuais alterações no Calendário Escolar Oficial da DAC.',
      `Fonte oficial DAC: ${item.officialUrl}`,
    ];

    return {
      uid: `${item.id}@guia-unicamp-limeira`,
      summary,
      description: descLines.join('\n\n'),
      url: item.officialUrl,
      location: options.contextLabel ?? 'Unicamp Limeira · FT e FCA',
      start,
      end: endExclusive,
      allDay: true,
      categories: [item.categoryLabel, 'Unicamp Limeira'],
    };
  });
}
