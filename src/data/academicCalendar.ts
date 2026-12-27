import content from '@/content/data/academicCalendar.json';
import dacSnapshotRaw from '@/content/data/dacCalendarEvents.json';
import type { CampusId, CourseId } from './courses';
import type {
  DacCalendarEvent,
  DacCalendarSnapshot,
  DacEventCategory,
  DacSemesterKey,
} from '@/modules/calendar/dacParser';

export type MilestoneCategory = 'matricula' | 'aulas' | 'trancamento' | 'avaliacoes' | 'conclusao';
export type CampusScope = 'all' | CampusId;
export type SemesterScope = '1S' | '2S' | 'verao' | 'ambos';

export interface AcademicMilestone {
  id: string;
  category: MilestoneCategory;
  categoryLabel: string;
  title: string;
  description: string;
  campusScope: CampusScope;
  courseSlugs?: CourseId[];
  semesterScope: SemesterScope;
  typicalMonths: number[];
  typicalPeriod: string;
  actionGuidance: string;
  criticalRisk: string;
  icsSummary: string;
  icsGuidance: string;
  officialUrl: string;
}

export interface CanonicalResource {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface CalendarFilterCriteria {
  category: string;
  campus: CampusScope;
  courseId: CourseId | 'all';
  month: number | 'all';
  searchQuery: string;
}

export interface DacEventFilterCriteria {
  year: number;
  category: DacEventCategory | 'all';
  campus: CampusScope;
  courseId: CourseId | 'all';
  semester: DacSemesterKey | 'all';
  showComplete: boolean;
  searchQuery: string;
}

export interface EventCountdown {
  status: 'ongoing' | 'today' | 'upcoming' | 'past';
  daysDelta: number;
  label: string;
}

export const canonicalAcademicResources: CanonicalResource[] =
  content.canonicalAcademicResources as CanonicalResource[];

export const academicMilestonesData: AcademicMilestone[] =
  content.academicMilestonesData as AcademicMilestone[];

export const dacCalendarSnapshot: DacCalendarSnapshot =
  dacSnapshotRaw as DacCalendarSnapshot;

export const dacCalendarEventsData: DacCalendarEvent[] =
  dacCalendarSnapshot.events;

export function normalizeCalendarSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterAcademicMilestones(
  milestones: readonly AcademicMilestone[],
  criteria: CalendarFilterCriteria,
): AcademicMilestone[] {
  const normalizedQuery = normalizeCalendarSearch(criteria.searchQuery);

  return milestones.filter((milestone) => {
    if (criteria.category !== 'all' && milestone.category !== criteria.category) {
      return false;
    }

    if (
      criteria.campus !== 'all' &&
      milestone.campusScope !== 'all' &&
      milestone.campusScope !== criteria.campus
    ) {
      return false;
    }

    if (
      criteria.courseId !== 'all' &&
      milestone.courseSlugs &&
      milestone.courseSlugs.length > 0 &&
      !milestone.courseSlugs.includes(criteria.courseId)
    ) {
      return false;
    }

    if (criteria.month !== 'all' && !milestone.typicalMonths.includes(criteria.month)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeCalendarSearch(
      [
        milestone.title,
        milestone.description,
        milestone.categoryLabel,
        milestone.typicalPeriod,
        milestone.actionGuidance,
        milestone.criticalRisk,
      ].join(' '),
    );

    return haystack.includes(normalizedQuery);
  });
}

// Verifica se um evento ocorre em algum dia dentro do mes informado (considerando intervalos multi-mes).
export function eventOccursInMonth(
  event: Pick<DacCalendarEvent, 'startDate' | 'endDate'>,
  year: number,
  month: number,
): boolean {
  const monthStart = `${year}-${String(month).padStart(2, '0')}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const monthEnd = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
  return event.startDate <= monthEnd && event.endDate >= monthStart;
}

// Verifica se um evento abrange uma data exata YYYY-MM-DD.
export function eventOccursOnDate(
  event: Pick<DacCalendarEvent, 'startDate' | 'endDate'>,
  isoDate: string,
): boolean {
  return event.startDate <= isoDate && event.endDate >= isoDate;
}

export function filterDacCalendarEvents(
  events: readonly DacCalendarEvent[],
  criteria: DacEventFilterCriteria,
): DacCalendarEvent[] {
  const normalizedQuery = normalizeCalendarSearch(criteria.searchQuery);

  return events.filter((event) => {
    if (event.year !== criteria.year) {
      return false;
    }

    if (!criteria.showComplete && event.tier !== 'essential') {
      return false;
    }

    if (criteria.category !== 'all' && event.category !== criteria.category) {
      return false;
    }

    if (
      criteria.campus !== 'all' &&
      event.campusScope !== 'all' &&
      event.campusScope !== criteria.campus
    ) {
      return false;
    }

    if (
      criteria.courseId !== 'all' &&
      event.courseSlugs &&
      event.courseSlugs.length > 0 &&
      !event.courseSlugs.includes(criteria.courseId)
    ) {
      return false;
    }

    if (criteria.semester !== 'all' && event.semester !== criteria.semester) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeCalendarSearch(
      [
        event.shortTitle,
        event.description,
        event.categoryLabel,
        event.dateLabel,
      ].join(' '),
    );

    return haystack.includes(normalizedQuery);
  });
}

function isoToUtcMidnight(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function getEventCountdown(
  event: Pick<DacCalendarEvent, 'startDate' | 'endDate'>,
  referenceIsoDate: string,
): EventCountdown {
  const refMs = isoToUtcMidnight(referenceIsoDate);
  const startMs = isoToUtcMidnight(event.startDate);
  const endMs = isoToUtcMidnight(event.endDate);
  const dayMs = 86_400_000;

  if (refMs === startMs && refMs === endMs) {
    return { status: 'today', daysDelta: 0, label: 'Hoje' };
  }

  if (refMs >= startMs && refMs <= endMs) {
    const remaining = Math.round((endMs - refMs) / dayMs);
    return {
      status: 'ongoing',
      daysDelta: 0,
      label: remaining === 0 ? 'Termina hoje' : `Em andamento · falta ${remaining} d`,
    };
  }

  if (refMs < startMs) {
    const days = Math.round((startMs - refMs) / dayMs);
    return {
      status: 'upcoming',
      daysDelta: days,
      label: days === 1 ? 'Amanhã' : `em ${days} dias`,
    };
  }

  const daysAgo = Math.round((refMs - endMs) / dayMs);
  return {
    status: 'past',
    daysDelta: -daysAgo,
    label: daysAgo === 1 ? 'Ontem' : `há ${daysAgo} dias`,
  };
}

export function formatSyncedDatePt(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}
