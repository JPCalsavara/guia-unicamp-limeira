'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Search,
  ExternalLink,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  canonicalAcademicResources,
  dacCalendarEventsData,
  dacCalendarSnapshot,
  eventOccursInMonth,
  filterDacCalendarEvents,
  formatSyncedDatePt,
  getEventCountdown,
  type CampusScope,
} from '@/data/academicCalendar';
import { COURSES, getCourse, getCoursesByCampus, type CourseId } from '@/data/courses';
import { useStudentProfile } from '@/modules/preferences/useStudentProfile';
import {
  buildDacCalendarIcsEvents,
  downloadIcsFile,
  generateIcsCalendar,
  type DacCalendarEvent,
  type DacEventCategory,
  type DacSemesterKey,
} from '@/modules/calendar';
import styles from './AcademicCalendar.module.scss';
import text from '@/content/ui/academicCalendar.json';
import { fillTemplate } from '@/content/template';

type CalendarViewMode = 'semester' | 'month' | 'year';

interface AcademicCalendarProps {
  defaultCourseId?: CourseId;
  referenceDateOverride?: string; // YYYY-MM-DD para testes deterministicos
}

const CATEGORY_OPTIONS = text.categories as Array<{
  key: DacEventCategory | 'all';
  label: string;
}>;
const CAMPUS_OPTIONS = text.campusFilter.options as Array<{
  key: CampusScope;
  label: string;
}>;
const SEMESTER_OPTIONS = text.semesterTabs.options as Array<{
  key: DacSemesterKey;
  label: string;
}>;
const MONTH_OPTIONS = text.monthFilter.months;
const WEEKDAYS = text.monthFilter.weekdays;
const WEEKDAYS_SHORT = text.monthFilter.weekdaysShort;
const MONTH_LABEL_MAP = new Map<number, string>(
  MONTH_OPTIONS.map((m) => [m.value, m.label]),
);

const CATEGORY_CLASS_MAP: Record<DacEventCategory, string> = {
  matricula: styles.catMatricula,
  aulas: styles.catAulas,
  feriados: styles.catFeriados,
  trancamento: styles.catTrancamento,
  avaliacoes: styles.catAvaliacoes,
  conclusao: styles.catConclusao,
};

const AVAILABLE_YEARS = dacCalendarSnapshot.years;

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseIso(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split('-').map(Number);
  return { year: y, month: m, day: d };
}

function daySpanLength(startIso: string, endIso: string): number {
  const s = parseIso(startIso);
  const e = parseIso(endIso);
  const ms = Date.UTC(e.year, e.month - 1, e.day) - Date.UTC(s.year, s.month - 1, s.day);
  return Math.round(ms / 86_400_000) + 1;
}

// Para prazos curtos (ate 14 dias), marca todos os dias do intervalo; para janelas longas (ex. 60 dias),
// destaca inicio e prazo final para manter a grade limpa e legivel.
function eventMatchesDayCell(event: DacCalendarEvent, isoDate: string): boolean {
  if (daySpanLength(event.startDate, event.endDate) <= 14) {
    return event.startDate <= isoDate && event.endDate >= isoDate;
  }
  return event.startDate === isoDate || event.endDate === isoDate;
}

function buildMonthGridCells(year: number, month: number): Array<number | null> {
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells: Array<number | null> = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
}

function getSemesterMonths(semester: DacSemesterKey): number[] {
  if (semester === '1S') return [1, 2, 3, 4, 5, 6];
  if (semester === '2S') return [7, 8, 9, 10, 11, 12];
  return [1, 2, 12];
}

function getCampusShortName(campus: CampusScope): string {
  if (campus === 'ft') return 'FT';
  if (campus === 'fca') return 'FCA';
  return 'FT e FCA';
}

export function AcademicCalendar({
  defaultCourseId,
  referenceDateOverride,
}: AcademicCalendarProps = {}) {
  const { profile, isLoaded } = useStudentProfile();
  const todayIso = referenceDateOverride ?? getTodayIso();
  const todayParts = parseIso(todayIso);

  const defaultYear = AVAILABLE_YEARS.includes(todayParts.year)
    ? todayParts.year
    : AVAILABLE_YEARS[0];
  const defaultSemester: DacSemesterKey = todayParts.month <= 6 ? '1S' : '2S';

  const initialCourse = defaultCourseId ?? 'all';
  const initialCampus: CampusScope = defaultCourseId
    ? getCourse(defaultCourseId).campus
    : 'all';

  const [selectedYear, setSelectedYear] = useState<number>(defaultYear);
  const [selectedSemester, setSelectedSemester] = useState<DacSemesterKey>(defaultSemester);
  const [viewMode, setViewMode] = useState<CalendarViewMode>('semester');
  const [focusedMonth, setFocusedMonth] = useState<number>(todayParts.month);
  const [selectedCategory, setSelectedCategory] = useState<DacEventCategory | 'all'>('all');
  const [selectedCampus, setSelectedCampus] = useState<CampusScope>(initialCampus);
  const [selectedCourse, setSelectedCourse] = useState<CourseId | 'all'>(initialCourse);
  const [showCompleteDac, setShowCompleteDac] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [hasManualScopeChange, setHasManualScopeChange] = useState<boolean>(
    Boolean(defaultCourseId),
  );
  const [exportFeedback, setExportFeedback] = useState<string>('');

  useEffect(() => {
    if (!isLoaded || hasManualScopeChange || !profile.course) {
      return;
    }
    const courseDef = getCourse(profile.course);
    setSelectedCampus(courseDef.campus);
    setSelectedCourse(courseDef.id);
  }, [isLoaded, hasManualScopeChange, profile.course]);

  const availableCourses = useMemo(() => {
    if (selectedCampus === 'all') return COURSES;
    return getCoursesByCampus(selectedCampus);
  }, [selectedCampus]);

  const yearBaseEvents = useMemo(() => {
    return filterDacCalendarEvents(dacCalendarEventsData, {
      year: selectedYear,
      category: selectedCategory,
      campus: selectedCampus,
      courseId: selectedCourse,
      semester: 'all',
      showComplete: showCompleteDac,
      searchQuery,
    });
  }, [
    selectedYear,
    selectedCategory,
    selectedCampus,
    selectedCourse,
    showCompleteDac,
    searchQuery,
  ]);

  const semesterMonths = useMemo(
    () => getSemesterMonths(selectedSemester),
    [selectedSemester],
  );

  // Eventos exibidos na sub-sidebar e exportacao acompanham o escopo da visao ativa.
  const visibleEvents = useMemo(() => {
    if (viewMode === 'year') {
      return yearBaseEvents;
    }
    if (viewMode === 'month') {
      return yearBaseEvents.filter((event) =>
        eventOccursInMonth(event, selectedYear, focusedMonth),
      );
    }
    if (selectedSemester === 'verao') {
      return yearBaseEvents.filter((event) => event.semester === 'verao');
    }
    return yearBaseEvents.filter((event) =>
      semesterMonths.some((month) => eventOccursInMonth(event, selectedYear, month)),
    );
  }, [yearBaseEvents, viewMode, selectedYear, focusedMonth, selectedSemester, semesterMonths]);

  const totalEventsForYear = useMemo(
    () =>
      dacCalendarEventsData.filter(
        (e) => e.year === selectedYear && (showCompleteDac || e.tier === 'essential'),
      ).length,
    [selectedYear, showCompleteDac],
  );

  const activeEvent = useMemo<DacCalendarEvent | null>(() => {
    const pool = visibleEvents.length > 0 ? visibleEvents : yearBaseEvents;
    if (pool.length === 0) return null;

    if (selectedEventId) {
      const found = pool.find((e) => e.id === selectedEventId);
      if (found) return found;
    }

    const nextUpcoming = pool.find((e) => e.endDate >= todayIso);
    return nextUpcoming ?? pool[0];
  }, [visibleEvents, yearBaseEvents, selectedEventId, todayIso]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedCampus !== 'all' ||
    selectedCourse !== 'all' ||
    searchQuery.trim().length > 0;

  const isSyncedWithProfile =
    !hasManualScopeChange &&
    Boolean(profile.course) &&
    selectedCourse === profile.course;

  const handleCampusChange = (campus: CampusScope) => {
    setHasManualScopeChange(true);
    setSelectedCampus(campus);
    if (
      campus !== 'all' &&
      selectedCourse !== 'all' &&
      getCourse(selectedCourse).campus !== campus
    ) {
      setSelectedCourse('all');
    }
  };

  const handleCourseChange = (value: string) => {
    setHasManualScopeChange(true);
    if (value === 'all') {
      setSelectedCourse('all');
      return;
    }
    const courseId = value as CourseId;
    setSelectedCourse(courseId);
    setSelectedCampus(getCourse(courseId).campus);
  };

  const handleSelectEvent = (event: DacCalendarEvent) => {
    setSelectedEventId(event.id);
    const start = parseIso(event.startDate);
    if (start.year === selectedYear) {
      setFocusedMonth(start.month);
    }
  };

  const handleOpenMonth = (monthNum: number) => {
    setFocusedMonth(monthNum);
    setViewMode('month');
  };

  const handleStepMonth = (delta: -1 | 1) => {
    setFocusedMonth((prev) => {
      const next = prev + delta;
      if (next < 1) {
        const prevYearIdx = AVAILABLE_YEARS.indexOf(selectedYear) - 1;
        if (prevYearIdx >= 0) {
          setSelectedYear(AVAILABLE_YEARS[prevYearIdx]);
          return 12;
        }
        return 12;
      }
      if (next > 12) {
        const nextYearIdx = AVAILABLE_YEARS.indexOf(selectedYear) + 1;
        if (nextYearIdx < AVAILABLE_YEARS.length) {
          setSelectedYear(AVAILABLE_YEARS[nextYearIdx]);
          return 1;
        }
        return 1;
      }
      return next;
    });
  };

  const handleJumpToday = () => {
    if (AVAILABLE_YEARS.includes(todayParts.year)) {
      setSelectedYear(todayParts.year);
    }
    setFocusedMonth(todayParts.month);
    setSelectedSemester(todayParts.month <= 6 ? '1S' : '2S');
  };

  const handleResetFilters = () => {
    setHasManualScopeChange(true);
    setSelectedCategory('all');
    setSelectedCampus('all');
    setSelectedCourse('all');
    setSearchQuery('');
    setExportFeedback('');
  };

  const buildContextLabel = (): string => {
    if (selectedCourse !== 'all') {
      const course = getCourse(selectedCourse);
      return `${course.shortName} · ${course.campus.toUpperCase()}`;
    }
    return getCampusShortName(selectedCampus);
  };

  const handleExportSingle = (event: DacCalendarEvent) => {
    const contextLabel = buildContextLabel();
    const icsEvents = buildDacCalendarIcsEvents([event], {
      contextLabel,
      syncedAt: formatSyncedDatePt(dacCalendarSnapshot.syncedAt),
    });
    const ics = generateIcsCalendar(icsEvents, {
      calName: `Unicamp Limeira · ${event.shortTitle}`,
    });
    downloadIcsFile(ics, `unicamp-${event.id}.ics`);
    setExportFeedback(
      fillTemplate(text.export.feedbackSingle, {
        titulo: event.shortTitle,
        data: event.dateLabel,
      }),
    );
  };

  const handleExportBatch = () => {
    if (visibleEvents.length === 0) return;
    const contextLabel = buildContextLabel();
    const icsEvents = buildDacCalendarIcsEvents(visibleEvents, {
      contextLabel,
      syncedAt: formatSyncedDatePt(dacCalendarSnapshot.syncedAt),
    });
    const scopeSlug =
      selectedCourse !== 'all'
        ? selectedCourse
        : selectedCampus === 'all'
          ? 'ft-fca'
          : selectedCampus;
    const ics = generateIcsCalendar(icsEvents, {
      calName: `Calendário DAC ${selectedYear} · ${contextLabel}`,
    });
    downloadIcsFile(ics, `calendario-dac-${selectedYear}-${scopeSlug}.ics`);
    setExportFeedback(
      fillTemplate(text.export.feedbackBatch, {
        visiveis: visibleEvents.length,
        ano: selectedYear,
      }),
    );
  };

  const focusedMonthLabel = MONTH_LABEL_MAP.get(focusedMonth) ?? String(focusedMonth);
  const monthGridCells = useMemo(
    () => buildMonthGridCells(selectedYear, focusedMonth),
    [selectedYear, focusedMonth],
  );
  const focusedMonthEvents = useMemo(
    () =>
      yearBaseEvents.filter((event) =>
        eventOccursInMonth(event, selectedYear, focusedMonth),
      ),
    [yearBaseEvents, selectedYear, focusedMonth],
  );

  const syncedDateFormatted = formatSyncedDatePt(dacCalendarSnapshot.syncedAt);

  return (
    <div className={styles.wrapper} id="painel-calendario-academico">
      <div className={styles.topHeader}>
        <div className={styles.headerIntro}>
          <div className={styles.titleRow}>
            <h3 className={styles.canonicalTitle}>
              <Calendar size={18} aria-hidden="true" />
              {text.canonical.title}
            </h3>

            <div className={styles.headerBadges}>
              <span className={styles.syncedPill}>
                <CheckCircle2 size={13} aria-hidden="true" />
                {fillTemplate(text.canonical.syncedBadge, {
                  data: syncedDateFormatted,
                })}
              </span>

              {isSyncedWithProfile && profile.course && (
                <span className={styles.profilePill} role="status">
                  <Sparkles size={13} aria-hidden="true" />
                  {fillTemplate(text.profileNotice.synced, {
                    curso: getCourse(profile.course).shortName,
                    campus: getCourse(profile.course).campus.toUpperCase(),
                  })}
                  <button
                    type="button"
                    className={styles.profilePillReset}
                    onClick={handleResetFilters}
                  >
                    {text.profileNotice.clearProfileFilter}
                  </button>
                </span>
              )}
            </div>
          </div>

          <p className={styles.canonicalSubtitle}>{text.canonical.subtitle}</p>
        </div>

        <div className={styles.canonicalLinksRow}>
          {canonicalAcademicResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.canonicalPill}
              title={fillTemplate(text.canonical.cardTitle, {
                titulo: resource.title,
              })}
            >
              <span>{resource.title}</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <div
            className={styles.segmentedGroup}
            role="group"
            aria-label={text.yearFilter.ariaLabel}
          >
            {AVAILABLE_YEARS.map((year) => (
              <button
                key={year}
                type="button"
                className={`${styles.segBtn} ${selectedYear === year ? styles.segActive : ''}`}
                onClick={() => setSelectedYear(year)}
                aria-pressed={selectedYear === year}
              >
                {year}
              </button>
            ))}
          </div>

          <div
            className={styles.segmentedGroup}
            role="group"
            aria-label={text.campusFilter.ariaLabel}
          >
            {CAMPUS_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`${styles.segBtn} ${selectedCampus === opt.key ? styles.segActive : ''}`}
                onClick={() => handleCampusChange(opt.key)}
                aria-pressed={selectedCampus === opt.key}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            className={styles.compactSelect}
            value={selectedCourse}
            onChange={(e) => handleCourseChange(e.target.value)}
            aria-label={text.courseFilter.ariaLabel}
          >
            <option value="all">{text.courseFilter.allOption}</option>
            {availableCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.shortName} · {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.toolbarRight}>
          <div
            className={styles.segmentedGroup}
            role="group"
            aria-label={text.viewMode.ariaLabel}
          >
            <button
              type="button"
              className={`${styles.segBtn} ${viewMode === 'semester' ? styles.segActive : ''}`}
              onClick={() => setViewMode('semester')}
              aria-pressed={viewMode === 'semester'}
            >
              {text.viewMode.semester}
            </button>
            <button
              type="button"
              className={`${styles.segBtn} ${viewMode === 'month' ? styles.segActive : ''}`}
              onClick={() => setViewMode('month')}
              aria-pressed={viewMode === 'month'}
            >
              {text.viewMode.month}
            </button>
            <button
              type="button"
              className={`${styles.segBtn} ${viewMode === 'year' ? styles.segActive : ''}`}
              onClick={() => setViewMode('year')}
              aria-pressed={viewMode === 'year'}
            >
              {text.viewMode.year}
            </button>
          </div>

          <button
            type="button"
            className={styles.exportPrimaryBtn}
            onClick={handleExportBatch}
            disabled={visibleEvents.length === 0}
            title={text.export.batchTitle}
            aria-label={text.export.batchAriaLabel}
          >
            <CalendarPlus size={15} aria-hidden="true" />
            {text.export.batchButton}
          </button>
        </div>
      </div>

      <div className={styles.categoriesBar}>
        <div
          className={styles.categoriesRow}
          role="group"
          aria-label={text.filtersAriaLabel}
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`${styles.filterBtn} ${selectedCategory === opt.key ? styles.filterActive : ''}`}
              onClick={() => setSelectedCategory(opt.key)}
              aria-pressed={selectedCategory === opt.key}
            >
              {opt.label}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              className={styles.resetBtn}
              onClick={handleResetFilters}
            >
              <RotateCcw size={12} aria-hidden="true" />
              {text.resetFilters}
            </button>
          )}
        </div>

        <label className={styles.tierToggle}>
          <input
            type="checkbox"
            checked={showCompleteDac}
            onChange={(e) => setShowCompleteDac(e.target.checked)}
          />
          <span>{text.tierToggle.label}</span>
        </label>
      </div>

      {exportFeedback && (
        <div className={styles.exportFeedback} role="status" aria-live="polite">
          {exportFeedback}
        </div>
      )}

      <div className={styles.workspaceGrid}>
        <aside className={styles.eventsSidebar} aria-label={text.sidebar.title}>
          <div className={styles.sidebarHeader}>
            <span className={styles.sidebarTitle}>{text.sidebar.title}</span>
            <span className={styles.sidebarCount}>
              {fillTemplate(text.sidebar.count, {
                visiveis: visibleEvents.length,
                total: totalEventsForYear,
              })}
            </span>
          </div>

          <div className={styles.searchBox}>
            <Search size={14} className={styles.searchIcon} aria-hidden="true" />
            <input
              type="text"
              className={styles.searchInput}
              placeholder={text.search.placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={text.search.ariaLabel}
            />
          </div>

          {visibleEvents.length === 0 ? (
            <p className={styles.sidebarEmpty}>{text.sidebar.empty}</p>
          ) : (
            <ul className={styles.eventsList}>
              {visibleEvents.map((event) => {
                const isSelected = activeEvent?.id === event.id;
                const countdown = getEventCountdown(event, todayIso);

                return (
                  <li key={event.id}>
                    <button
                      type="button"
                      className={`${styles.eventListItem} ${isSelected ? styles.eventListItemActive : ''} ${countdown.status === 'past' ? styles.eventListItemPast : ''}`}
                      onClick={() => handleSelectEvent(event)}
                      aria-pressed={isSelected}
                    >
                      <span
                        className={`${styles.catDot} ${CATEGORY_CLASS_MAP[event.category]}`}
                        aria-hidden="true"
                      />
                      <span className={styles.eventItemBody}>
                        <span className={styles.eventItemTop}>
                          <span className={styles.eventDateStrong}>
                            {event.dateLabel}
                          </span>
                          <span
                            className={`${styles.countdownPill} ${
                              countdown.status === 'today' || countdown.status === 'ongoing'
                                ? styles.countdownActive
                                : countdown.status === 'upcoming'
                                  ? styles.countdownUpcoming
                                  : styles.countdownPast
                            }`}
                          >
                            {countdown.label}
                          </span>
                        </span>
                        <span className={styles.eventItemTitle}>
                          {event.shortTitle}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        <div className={styles.calendarStage}>
          {viewMode === 'semester' && (
            <>
              <div className={styles.stageHeader}>
                <div
                  className={styles.segmentedGroup}
                  role="group"
                  aria-label={text.semesterTabs.ariaLabel}
                >
                  {SEMESTER_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      className={`${styles.segBtn} ${selectedSemester === opt.key ? styles.segActive : ''}`}
                      onClick={() => setSelectedSemester(opt.key)}
                      aria-pressed={selectedSemester === opt.key}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <span className={styles.stageHint}>
                  {showCompleteDac
                    ? text.tierToggle.hintComplete
                    : text.tierToggle.hintEssential}
                </span>
              </div>

              <div
                className={`${styles.semesterMiniGrid} ${selectedSemester === 'verao' ? styles.semesterMiniGridVerao : ''}`}
              >
                {semesterMonths.map((monthNum) => {
                  const monthName = MONTH_LABEL_MAP.get(monthNum) ?? String(monthNum);
                  const cells = buildMonthGridCells(selectedYear, monthNum);
                  const monthEvents = visibleEvents.filter((e) =>
                    eventOccursInMonth(e, selectedYear, monthNum),
                  );
                  const isCurrentMonth =
                    selectedYear === todayParts.year && monthNum === todayParts.month;

                  return (
                    <div
                      key={`${selectedYear}-${monthNum}`}
                      className={`${styles.miniMonthCard} ${isCurrentMonth ? styles.miniMonthCardCurrent : ''}`}
                    >
                      <button
                        type="button"
                        className={styles.miniMonthHeader}
                        onClick={() => handleOpenMonth(monthNum)}
                        title={text.viewMode.openMonth}
                      >
                        <span className={styles.miniMonthTitle}>{monthName}</span>
                        {isCurrentMonth && (
                          <span className={styles.nowPill}>
                            {text.monthFilter.todayBadge}
                          </span>
                        )}
                      </button>

                      <div className={styles.miniWeekdays}>
                        {WEEKDAYS_SHORT.map((wd, idx) => (
                          <span key={`${monthNum}-wd-${idx}`}>{wd}</span>
                        ))}
                      </div>

                      <div className={styles.miniDaysGrid}>
                        {cells.map((day, idx) => {
                          if (day === null) {
                            return (
                              <span
                                key={`${monthNum}-empty-${idx}`}
                                className={styles.miniDayEmpty}
                              />
                            );
                          }

                          const iso = `${selectedYear}-${pad2(monthNum)}-${pad2(day)}`;
                          const dayEvents = monthEvents.filter((ev) =>
                            eventMatchesDayCell(ev, iso),
                          );
                          const primary = dayEvents[0];
                          const isToday = iso === todayIso;
                          const isSelectedDay =
                            activeEvent !== null &&
                            eventMatchesDayCell(activeEvent, iso);

                          if (dayEvents.length === 0) {
                            return (
                              <span
                                key={iso}
                                className={`${styles.miniDayNum} ${isToday ? styles.miniDayToday : ''}`}
                              >
                                {day}
                              </span>
                            );
                          }

                          return (
                            <button
                              key={iso}
                              type="button"
                              className={`${styles.miniDayBtn} ${CATEGORY_CLASS_MAP[primary.category]} ${isToday ? styles.miniDayToday : ''} ${isSelectedDay ? styles.miniDaySelected : ''}`}
                              onClick={() => handleSelectEvent(primary)}
                              title={`${pad2(day)} ${monthName}: ${dayEvents.map((e) => e.shortTitle).join(' · ')}`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>

                      <div className={styles.miniMonthEvents}>
                        {monthEvents.length === 0 ? (
                          <span className={styles.monthQuiet}>Sem eventos</span>
                        ) : (
                          <>
                            {monthEvents.slice(0, 3).map((ev) => (
                              <button
                                key={`${monthNum}-${ev.id}`}
                                type="button"
                                className={`${styles.miniEventPill} ${CATEGORY_CLASS_MAP[ev.category]} ${activeEvent?.id === ev.id ? styles.miniEventPillActive : ''}`}
                                onClick={() => handleSelectEvent(ev)}
                              >
                                <span className={styles.pillDay}>
                                  {ev.startDate.slice(8, 10)}
                                </span>
                                <span className={styles.pillLabel}>
                                  {ev.shortTitle}
                                </span>
                              </button>
                            ))}
                            {monthEvents.length > 3 && (
                              <button
                                type="button"
                                className={styles.moreMonthBtn}
                                onClick={() => handleOpenMonth(monthNum)}
                              >
                                {fillTemplate(text.viewMode.moreEvents, {
                                  qtd: monthEvents.length - 3,
                                })}
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {viewMode === 'month' && (
            <div className={styles.monthViewBox}>
              <div className={styles.stageHeader}>
                <div className={styles.monthNavGroup}>
                  <button
                    type="button"
                    className={styles.navIconBtn}
                    onClick={() => handleStepMonth(-1)}
                    aria-label={text.viewMode.prevMonth}
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <span className={styles.calendarHeading}>
                    {focusedMonthLabel} {selectedYear}
                  </span>
                  <button
                    type="button"
                    className={styles.navIconBtn}
                    onClick={() => handleStepMonth(1)}
                    aria-label={text.viewMode.nextMonth}
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className={styles.todayBtn}
                  onClick={handleJumpToday}
                >
                  {text.viewMode.todayButton}
                </button>
              </div>

              <div className={styles.monthCalendarGrid}>
                {WEEKDAYS.map((dayName) => (
                  <div key={dayName} className={styles.weekdayHeader}>
                    {dayName}
                  </div>
                ))}

                {monthGridCells.map((day, idx) => {
                  if (day === null) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className={`${styles.dayCell} ${styles.dayCellEmpty}`}
                      />
                    );
                  }

                  const iso = `${selectedYear}-${pad2(focusedMonth)}-${pad2(day)}`;
                  const dayEvents = focusedMonthEvents.filter((ev) =>
                    eventMatchesDayCell(ev, iso),
                  );
                  const isToday = iso === todayIso;

                  return (
                    <div
                      key={iso}
                      className={`${styles.dayCell} ${isToday ? styles.dayCellToday : ''}`}
                    >
                      <span className={styles.dayNumber}>{day}</span>
                      <div className={styles.dayEventsStack}>
                        {dayEvents.slice(0, 2).map((ev) => (
                          <button
                            key={`${iso}-${ev.id}`}
                            type="button"
                            className={`${styles.dayEventPill} ${CATEGORY_CLASS_MAP[ev.category]} ${activeEvent?.id === ev.id ? styles.dayEventPillActive : ''}`}
                            onClick={() => handleSelectEvent(ev)}
                            title={`${ev.dateLabel} · ${ev.shortTitle}`}
                          >
                            {ev.shortTitle}
                          </button>
                        ))}
                        {dayEvents.length > 2 && (
                          <button
                            type="button"
                            className={styles.dayMoreLink}
                            onClick={() => handleSelectEvent(dayEvents[2])}
                          >
                            {fillTemplate(text.viewMode.moreEvents, {
                              qtd: dayEvents.length - 2,
                            })}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === 'year' && (
            <div className={styles.yearGrid}>
              {MONTH_OPTIONS.map((month) => {
                const items = yearBaseEvents.filter((e) =>
                  eventOccursInMonth(e, selectedYear, month.value),
                );
                const isCurrent =
                  selectedYear === todayParts.year && month.value === todayParts.month;

                return (
                  <div
                    key={month.value}
                    className={`${styles.yearMonthTile} ${isCurrent ? styles.miniMonthCardCurrent : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.miniMonthHeader}
                      onClick={() => handleOpenMonth(month.value)}
                    >
                      <span className={styles.miniMonthTitle}>{month.label}</span>
                      {isCurrent && (
                        <span className={styles.nowPill}>
                          {text.monthFilter.todayBadge}
                        </span>
                      )}
                    </button>

                    <div className={styles.miniMonthEvents}>
                      {items.length === 0 ? (
                        <span className={styles.monthQuiet}>Sem eventos</span>
                      ) : (
                        <>
                          {items.slice(0, 3).map((ev) => (
                            <button
                              key={`${month.value}-${ev.id}`}
                              type="button"
                              className={`${styles.miniEventPill} ${CATEGORY_CLASS_MAP[ev.category]} ${activeEvent?.id === ev.id ? styles.miniEventPillActive : ''}`}
                              onClick={() => handleSelectEvent(ev)}
                            >
                              <span className={styles.pillDay}>
                                {ev.startDate.slice(8, 10)}
                              </span>
                              <span className={styles.pillLabel}>
                                {ev.shortTitle}
                              </span>
                            </button>
                          ))}
                          {items.length > 3 && (
                            <button
                              type="button"
                              className={styles.moreMonthBtn}
                              onClick={() => handleOpenMonth(month.value)}
                            >
                              {fillTemplate(text.viewMode.moreEvents, {
                                qtd: items.length - 3,
                              })}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeEvent && (
            <article className={styles.detailCard} aria-live="polite">
              <div className={styles.detailHeader}>
                <div className={styles.detailBadges}>
                  <span
                    className={`${styles.categoryTag} ${CATEGORY_CLASS_MAP[activeEvent.category]}`}
                  >
                    {activeEvent.categoryLabel}
                  </span>
                  <span className={styles.dateBadge}>
                    <Clock size={12} aria-hidden="true" />
                    {activeEvent.dateLabel} · {activeEvent.year}
                  </span>
                  <span className={styles.campusTag}>
                    {getEventCountdown(activeEvent, todayIso).label}
                  </span>
                  <span className={styles.campusTag}>
                    {text.detail.campusBadges[activeEvent.campusScope]}
                  </span>
                  <span className={styles.campusTag}>
                    {text.detail.semesterBadges[activeEvent.semester]}
                  </span>
                </div>

                <div className={styles.detailActions}>
                  <button
                    type="button"
                    className={styles.icsButton}
                    onClick={() => handleExportSingle(activeEvent)}
                    title={text.export.singleTitle}
                    aria-label={fillTemplate(text.export.singleAriaLabel, {
                      titulo: activeEvent.shortTitle,
                    })}
                  >
                    <CalendarPlus size={14} aria-hidden="true" />
                    {text.export.singleButton}
                  </button>
                  <a
                    href={activeEvent.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.officialLink}
                  >
                    {text.detail.officialLink}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <h4 className={styles.detailTitle}>{activeEvent.shortTitle}</h4>
              <p className={styles.detailDesc}>{activeEvent.description}</p>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
