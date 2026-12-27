'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Info,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import { getCourse, type CourseId } from '@/data/courses';
import {
  COMPLEMENTARY_COURSES,
  evaluateComplementaryHours,
  getComplementaryConfig,
  hasComplementaryConfig,
  type ActivityEntry,
  type ComplementaryCourseId,
} from '@/data/complementaryHours';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/complementaryHoursCalculator.json';
import styles from './ComplementaryHoursCalculator.module.scss';

export interface ComplementaryHoursCalculatorProps {
  courseId?: CourseId;
}

const STORAGE_KEY = 'ft_complementary_hours_v1';

function readStoredEntries(): Record<string, ActivityEntry[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, ActivityEntry[]>;
  } catch {
    return {};
  }
}

function writeStoredEntries(map: Record<string, ActivityEntry[]>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignora falha de armazenamento em modo privado
  }
}

function getCurrentSemesterDefault(): string {
  const now = new Date();
  const period = now.getMonth() < 6 ? 1 : 2;
  return `${now.getFullYear()}-${period}`;
}

export function ComplementaryHoursCalculator({ courseId }: ComplementaryHoursCalculatorProps) {
  const { profile } = useStudentProfile();
  const lockedCourse: ComplementaryCourseId | null = hasComplementaryConfig(courseId) ? courseId : null;

  const initialCourse: ComplementaryCourseId =
    lockedCourse ?? (hasComplementaryConfig(profile.course) ? profile.course : 'bsi');

  const [selectedCourse, setSelectedCourse] = useState<ComplementaryCourseId>(initialCourse);
  const [selectedRegimeId, setSelectedRegimeId] = useState<string>(
    () => getComplementaryConfig(initialCourse).regimes[0].id
  );
  const [entriesByRegime, setEntriesByRegime] = useState<Record<string, ActivityEntry[]>>({});
  const [hydrated, setHydrated] = useState(false);

  // Estado do formulario
  const [categoryId, setCategoryId] = useState<string>(
    () => getComplementaryConfig(initialCourse).regimes[0].categories[0].id
  );
  const [titleInput, setTitleInput] = useState<string>('');
  const [hoursInput, setHoursInput] = useState<string>('');
  const [semesterInput, setSemesterInput] = useState<string>(getCurrentSemesterDefault);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setEntriesByRegime(readStoredEntries());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      writeStoredEntries(entriesByRegime);
    }
  }, [entriesByRegime, hydrated]);

  useEffect(() => {
    if (lockedCourse) {
      setSelectedCourse(lockedCourse);
      return;
    }
    if (hasComplementaryConfig(profile.course)) {
      setSelectedCourse(profile.course);
    }
  }, [lockedCourse, profile.course]);

  const courseConfig = getComplementaryConfig(selectedCourse);

  useEffect(() => {
    const firstRegime = courseConfig.regimes[0];
    setSelectedRegimeId(firstRegime.id);
    setCategoryId(firstRegime.categories[0].id);
    setFormError(null);
  }, [courseConfig]);

  const activeRegime =
    courseConfig.regimes.find((r) => r.id === selectedRegimeId) ?? courseConfig.regimes[0];

  useEffect(() => {
    if (!activeRegime.categories.some((c) => c.id === categoryId)) {
      setCategoryId(activeRegime.categories[0].id);
    }
  }, [activeRegime, categoryId]);

  const activeCategory =
    activeRegime.categories.find((c) => c.id === categoryId) ?? activeRegime.categories[0];

  const currentEntries = useMemo(
    () => entriesByRegime[activeRegime.id] ?? [],
    [entriesByRegime, activeRegime.id]
  );

  const evaluation = useMemo(
    () => evaluateComplementaryHours(activeRegime, currentEntries),
    [activeRegime, currentEntries]
  );

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedHours = Number(hoursInput.replace(',', '.'));
    const trimmedTitle = titleInput.trim();

    if (!trimmedTitle || !Number.isFinite(parsedHours) || parsedHours <= 0) {
      setFormError(text.form.validationError);
      return;
    }

    const newEntry: ActivityEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      categoryId: activeCategory.id,
      title: trimmedTitle,
      rawHours: parsedHours,
      semester: semesterInput.trim() || getCurrentSemesterDefault(),
    };

    setEntriesByRegime((prev) => ({
      ...prev,
      [activeRegime.id]: [...(prev[activeRegime.id] ?? []), newEntry],
    }));
    setTitleInput('');
    setHoursInput('');
    setFormError(null);
  };

  const handleRemoveEntry = (entryId: string) => {
    setEntriesByRegime((prev) => ({
      ...prev,
      [activeRegime.id]: (prev[activeRegime.id] ?? []).filter((item) => item.id !== entryId),
    }));
  };

  const handleClearEntries = () => {
    setEntriesByRegime((prev) => ({
      ...prev,
      [activeRegime.id]: [],
    }));
  };

  const showFallbackNotice =
    !lockedCourse && Boolean(profile.course) && !hasComplementaryConfig(profile.course);
  const fallbackCourseName =
    showFallbackNotice && profile.course ? getCourse(profile.course).name : '';

  const headingTitle = lockedCourse
    ? fillTemplate(text.fixedCourseTitle, { curso: courseConfig.courseName })
    : text.title;

  const statusTone = evaluation.isComplete
    ? 'complete'
    : !evaluation.meetsDiversityRequirement && evaluation.remainingHours === 0
      ? 'warning'
      : 'pending';

  const statusTitle =
    statusTone === 'complete'
      ? text.progress.completeTitle
      : statusTone === 'warning'
        ? text.progress.diversityMissingTitle
        : fillTemplate(text.progress.pendingTitle, {
            faltam: evaluation.remainingHours,
            codigo: activeRegime.code,
          });

  const statusDetail =
    statusTone === 'complete'
      ? fillTemplate(text.progress.completeDetail, {
          validas: evaluation.totalValidHours,
          meta: activeRegime.targetHours,
          codigo: activeRegime.code,
        })
      : statusTone === 'warning'
        ? fillTemplate(text.progress.diversityMissingDetail, {
            codigo: activeRegime.code,
            minimo: activeRegime.minDistinctCategories,
            atual: evaluation.distinctCategoriesCount,
          })
        : fillTemplate(text.progress.pendingDetail, {
            meta: activeRegime.targetHours,
            creditos: activeRegime.targetCredits,
          });

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerArea}>
        <div className={styles.headerBadge}>
          <Calculator size={15} aria-hidden="true" />
          <span>{text.badge}</span>
        </div>
        <h3 className={styles.title}>{headingTitle}</h3>
        <p className={styles.subtitle}>{text.subtitle}</p>
      </div>

      {showFallbackNotice && (
        <div className={styles.fallbackNotice} role="status">
          <Info size={18} aria-hidden="true" className={styles.fallbackIcon} />
          <div className={styles.fallbackBody}>
            <strong>{fillTemplate(text.fallbackNotice.title, { curso: fallbackCourseName })}</strong>
            <p>{text.fallbackNotice.description}</p>
            <a
              href={text.fallbackNotice.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.inlineLink}
            >
              <span>{text.fallbackNotice.linkLabel}</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {!lockedCourse && (
        <div className={styles.courseTabs} role="tablist" aria-label={text.courseTabsAriaLabel}>
          {COMPLEMENTARY_COURSES.map((cfg) => {
            const isSelected = cfg.courseId === selectedCourse;
            return (
              <button
                key={cfg.courseId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.courseTab} ${isSelected ? styles.courseTabActive : ''}`}
                onClick={() => setSelectedCourse(cfg.courseId)}
              >
                {cfg.courseShortName}
              </button>
            );
          })}
        </div>
      )}

      {/* Seletor de disciplina / regulamento do curso */}
      <div className={styles.regimeSection}>
        <span className={styles.sectionLabel}>{text.regimeLabel}</span>
        <div className={styles.regimeRow} role="group" aria-label={text.regimeAriaLabel}>
          {courseConfig.regimes.map((regime) => {
            const isSelected = regime.id === activeRegime.id;
            return (
              <button
                key={regime.id}
                type="button"
                aria-pressed={isSelected}
                className={`${styles.regimeBtn} ${isSelected ? styles.regimeActive : ''}`}
                onClick={() => {
                  setSelectedRegimeId(regime.id);
                  setCategoryId(regime.categories[0].id);
                  setFormError(null);
                }}
              >
                <span className={styles.regimeTop}>
                  <strong>{regime.code}</strong>
                  <span className={styles.regimeKindTag}>{text.regimeKinds[regime.kind]}</span>
                </span>
                <span className={styles.regimeName}>{regime.name}</span>
                <span className={styles.regimeMeta}>
                  {fillTemplate(text.regimeMeta, {
                    horas: regime.targetHours,
                    creditos: regime.targetCredits,
                  })}{' '}
                  · {regime.catalogNote}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel de progresso */}
      <div className={`${styles.progressCard} ${styles[`tone_${statusTone}`]}`}>
        <div className={styles.progressHeader}>
          <div className={styles.progressStatus}>
            {statusTone === 'complete' ? (
              <CheckCircle2 size={20} aria-hidden="true" className={styles.statusIconComplete} />
            ) : statusTone === 'warning' ? (
              <AlertTriangle size={20} aria-hidden="true" className={styles.statusIconWarning} />
            ) : (
              <Calculator size={20} aria-hidden="true" className={styles.statusIconBrand} />
            )}
            <div>
              <strong className={styles.statusTitle}>{statusTitle}</strong>
              <p className={styles.statusDetail}>{statusDetail}</p>
            </div>
          </div>
          <a
            href={activeRegime.officialPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.pdfBtn}
          >
            <span>{activeRegime.officialPdfLabel}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label={text.progress.ariaLabel}
          aria-valuemin={0}
          aria-valuemax={activeRegime.targetHours}
          aria-valuenow={Math.min(evaluation.totalValidHours, activeRegime.targetHours)}
        >
          <div className={styles.progressFill} style={{ width: `${evaluation.progressPct}%` }} />
        </div>

        <dl className={styles.metricsGrid}>
          <div className={styles.metricBox}>
            <dt>{text.progress.metricValid}</dt>
            <dd>{evaluation.totalValidHours}h</dd>
          </div>
          <div className={styles.metricBox}>
            <dt>{text.progress.metricRemaining}</dt>
            <dd>{evaluation.remainingHours}h</dd>
          </div>
          <div className={styles.metricBox}>
            <dt>{text.progress.metricRaw}</dt>
            <dd>{evaluation.totalRawHours}h</dd>
          </div>
          <div
            className={`${styles.metricBox} ${evaluation.totalDiscardedByCap > 0 ? styles.metricWarn : ''}`}
          >
            <dt>{text.progress.metricDiscarded}</dt>
            <dd>{evaluation.totalDiscardedByCap}h</dd>
          </div>
        </dl>

        {evaluation.excessHours > 0 && (
          <p className={styles.excessNote}>
            {fillTemplate(text.progress.excessNote, { excesso: evaluation.excessHours })}
          </p>
        )}
        <p className={styles.deadlineNote}>{activeRegime.deadlineNote}</p>
      </div>

      {/* Formulario para adicionar certificado */}
      <form className={styles.entryForm} onSubmit={handleAddEntry} noValidate>
        <div className={styles.formHeader}>
          <h4 className={styles.formTitle}>{text.form.title}</h4>
          {currentEntries.length > 0 && (
            <button type="button" className={styles.clearBtn} onClick={handleClearEntries}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>{text.form.clearBtn}</span>
            </button>
          )}
        </div>

        <div className={styles.formField}>
          <label htmlFor={`calc-cat-${activeRegime.id}`} className={styles.fieldLabel}>
            {text.form.categoryLabel}
          </label>
          <select
            id={`calc-cat-${activeRegime.id}`}
            className={styles.selectInput}
            value={activeCategory.id}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            {activeRegime.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          <p className={styles.ruleHint}>{activeCategory.ruleSummary}</p>
          {activeCategory.multiplier > 1 && (
            <p className={styles.specialHint}>
              {fillTemplate(text.form.multiplierHint, { mult: activeCategory.multiplier })}
            </p>
          )}
          {activeCategory.requiresEvaluation && (
            <p className={styles.warningHint}>{text.form.evaluationHint}</p>
          )}
          {activeCategory.requiresExternalAudience && (
            <p className={styles.warningHint}>{text.form.externalHint}</p>
          )}
        </div>

        <div className={styles.formGrid}>
          <div className={styles.formField}>
            <label htmlFor={`calc-title-${activeRegime.id}`} className={styles.fieldLabel}>
              {text.form.titleLabel}
            </label>
            <input
              id={`calc-title-${activeRegime.id}`}
              type="text"
              className={styles.textInput}
              placeholder={text.form.titlePlaceholder}
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor={`calc-hours-${activeRegime.id}`} className={styles.fieldLabel}>
              {text.form.hoursLabel}
            </label>
            <div className={styles.hoursRow}>
              <input
                id={`calc-hours-${activeRegime.id}`}
                type="number"
                min="0.5"
                step="0.5"
                className={styles.numberInput}
                placeholder={String(activeCategory.suggestedHours)}
                value={hoursInput}
                onChange={(e) => setHoursInput(e.target.value)}
              />
              <button
                type="button"
                className={styles.suggestBtn}
                onClick={() => setHoursInput(String(activeCategory.suggestedHours))}
              >
                {fillTemplate(text.form.useSuggestedBtn, { horas: activeCategory.suggestedHours })}
              </button>
            </div>
          </div>

          <div className={styles.formField}>
            <label htmlFor={`calc-sem-${activeRegime.id}`} className={styles.fieldLabel}>
              {text.form.semesterLabel}
            </label>
            <input
              id={`calc-sem-${activeRegime.id}`}
              type="text"
              className={styles.textInput}
              placeholder={text.form.semesterPlaceholder}
              value={semesterInput}
              onChange={(e) => setSemesterInput(e.target.value)}
            />
          </div>
        </div>

        {formError && (
          <p className={styles.errorMsg} role="alert">
            {formError}
          </p>
        )}

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn}>
            <Plus size={15} aria-hidden="true" />
            <span>{text.form.addBtn}</span>
          </button>
        </div>
      </form>

      {/* Lista de certificados lancados */}
      <div className={styles.entriesSection}>
        <h4 className={styles.blockTitle}>{text.entries.title}</h4>
        {evaluation.entryResults.length === 0 ? (
          <div className={styles.emptyBox}>
            <strong>{text.entries.emptyTitle}</strong>
            <p>{text.entries.emptyText}</p>
          </div>
        ) : (
          <ul className={styles.entriesList}>
            {evaluation.entryResults.map((res) => {
              const cat = activeRegime.categories.find((c) => c.id === res.entry.categoryId);
              const mult = cat?.multiplier ?? 1;
              return (
                <li key={res.entry.id} className={styles.entryItem}>
                  <div className={styles.entryMain}>
                    <div className={styles.entryHeading}>
                      <strong className={styles.entryTitle}>{res.entry.title}</strong>
                      <span className={styles.entrySemester}>{res.entry.semester}</span>
                    </div>
                    <span className={styles.entryCategory}>{res.categoryLabel}</span>
                    <div className={styles.entryBadges}>
                      <span className={styles.validBadge}>
                        {fillTemplate(text.entries.validHoursLabel, { horas: res.validHours })}
                      </span>
                      <span className={styles.rawBadge}>
                        {fillTemplate(text.entries.rawHoursLabel, { horas: res.entry.rawHours })}
                      </span>
                      {mult > 1 && (
                        <span className={styles.bonusBadge}>
                          {fillTemplate(text.entries.bonusTag, { mult })}
                        </span>
                      )}
                      {res.capReason === 'semester' && (
                        <span className={styles.capBadge}>
                          {fillTemplate(text.entries.capSemesterTag, { descartadas: res.discardedHours })}
                        </span>
                      )}
                      {res.capReason === 'total' && (
                        <span className={styles.capBadge}>
                          {fillTemplate(text.entries.capTotalTag, { descartadas: res.discardedHours })}
                        </span>
                      )}
                      {res.capReason === 'both' && (
                        <span className={styles.capBadge}>
                          {fillTemplate(text.entries.capBothTag, { descartadas: res.discardedHours })}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    aria-label={fillTemplate(text.entries.removeAriaLabel, { titulo: res.entry.title })}
                    onClick={() => handleRemoveEntry(res.entry.id)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Resumo de tetos por categoria utilizada */}
      {evaluation.categoryBreakdown.length > 0 && (
        <div className={styles.breakdownSection}>
          <h4 className={styles.blockTitle}>{text.breakdown.title}</h4>
          <ul className={styles.breakdownList}>
            {evaluation.categoryBreakdown.map((item) => (
              <li key={item.categoryId} className={styles.breakdownItem}>
                <div className={styles.breakdownTop}>
                  <strong>{item.label}</strong>
                  <span className={styles.breakdownValue}>
                    {item.validHours}h
                    {item.maxTotalHours !== null ? ` / ${item.maxTotalHours}h` : ''}
                  </span>
                </div>
                <div className={styles.breakdownMeta}>
                  <span>
                    {item.maxTotalHours !== null
                      ? fillTemplate(text.breakdown.capTotal, { horas: item.maxTotalHours })
                      : item.maxPerSemesterHours !== null
                        ? fillTemplate(text.breakdown.capSemester, { horas: item.maxPerSemesterHours })
                        : text.breakdown.noCap}
                  </span>
                  {(item.hitTotalCap || item.hitSemesterCap) && (
                    <span className={styles.capBadge}>{text.breakdown.capReached}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Checklist de validade do comprovante */}
      <div className={styles.checklistBox}>
        <h4 className={styles.blockTitle}>{text.checklist.title}</h4>
        <ul className={styles.checklistItems}>
          {text.checklist.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.disclaimer}>{text.checklist.disclaimer}</p>
      </div>
    </div>
  );
}
