'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  RotateCcw,
  Compass,
  HeartPulse,
  AlertTriangle,
} from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import {
  CourseId,
  COURSE_MAX_YEARS,
  JourneyStage,
  StudentPriority,
  StudentAvailability,
  computeJourneyStageFromYear,
} from '@/types/studentProfile';
import { getCourse, getCourseYears, type CampusId } from '@/data/courses';
import { welcomeQuizSteps } from '@/data/welcomeQuiz';
import { buildRecommendation } from '@/lib/quizRecommendation';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/welcomeQuizModal.json';
import styles from './WelcomeQuizModal.module.scss';

export const OPEN_WELCOME_QUIZ_EVENT = 'ft_open_welcome_quiz';

interface QuizAnswers {
  campus: CampusId | null;
  course: CourseId | null;
  year: number | null;
  momento: JourneyStage | null;
  interesse: StudentPriority | null;
  carga: StudentAvailability | null;
}

const emptyAnswers: QuizAnswers = {
  campus: null,
  course: null,
  year: null,
  momento: null,
  interesse: null,
  carga: null,
};

export function WelcomeQuizModal() {
  const { profile, setProfile, isLoaded } = useStudentProfile();
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(emptyAnswers);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (isLoaded && !profile.course) {
      setIsOpen(true);
    }
  }, [isLoaded, profile.course]);

  useEffect(() => {
    const handleOpen = () => {
      setAnswers(emptyAnswers);
      setStepIndex(0);
      setShowResult(false);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_WELCOME_QUIZ_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_WELCOME_QUIZ_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const recommendation = useMemo(() => {
    if (!answers.course || !answers.momento || !answers.interesse || !answers.carga) {
      return null;
    }
    return buildRecommendation({
      course: answers.course,
      stage: answers.momento,
      priority: answers.interesse,
      availability: answers.carga,
    });
  }, [answers]);

  if (!isOpen) return null;

  const closeQuiz = () => {
    setIsOpen(false);
  };

  const restartQuiz = () => {
    setAnswers(emptyAnswers);
    setStepIndex(0);
    setShowResult(false);
  };

  const currentStep = welcomeQuizSteps[stepIndex];
  const totalSteps = welcomeQuizSteps.length;

  const isStepAnswered = (() => {
    switch (currentStep.id) {
      case 'campus':
        return answers.campus !== null;
      case 'curso':
        return answers.course !== null;
      case 'momento':
        return answers.momento !== null;
      case 'interesse':
        return answers.interesse !== null;
      case 'carga':
        return answers.carga !== null;
      default:
        return false;
    }
  })();

  const advanceStep = () => {
    if (stepIndex < totalSteps - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleSelect = (value: string) => {
    switch (currentStep.id) {
      case 'campus': {
        const nextCampus = value as CampusId;
        setAnswers((prev) => {
          const keepsCourse = Boolean(prev.course && getCourse(prev.course).campus === nextCampus);
          return {
            ...prev,
            campus: nextCampus,
            course: keepsCourse ? prev.course : null,
            year: keepsCourse ? prev.year : null,
            momento: keepsCourse ? prev.momento : null,
          };
        });
        break;
      }
      case 'curso': {
        const nextCourse = value as CourseId;
        setAnswers((prev) => {
          const maxYears = COURSE_MAX_YEARS[nextCourse];
          const nextYear = prev.year && prev.year <= maxYears ? prev.year : null;
          return {
            ...prev,
            course: nextCourse,
            year: nextYear,
            momento: nextYear ? computeJourneyStageFromYear(nextYear, nextCourse) : null,
          };
        });
        break;
      }
      case 'momento': {
        const parsedYear = Number(value);
        if (answers.course && Number.isInteger(parsedYear) && parsedYear >= 1) {
          const derivedStage = computeJourneyStageFromYear(parsedYear, answers.course) ?? 'meio';
          setAnswers((prev) => ({ ...prev, year: parsedYear, momento: derivedStage }));
        } else {
          setAnswers((prev) => ({ ...prev, momento: value as JourneyStage }));
        }
        break;
      }
      case 'interesse':
        setAnswers((prev) => ({ ...prev, interesse: value as StudentPriority }));
        break;
      case 'carga':
        setAnswers((prev) => ({ ...prev, carga: value as StudentAvailability }));
        break;
    }
    advanceStep();
  };

  const currentSelectedValue = (() => {
    switch (currentStep.id) {
      case 'campus':
        return answers.campus;
      case 'curso':
        return answers.course;
      case 'momento':
        return answers.year !== null ? String(answers.year) : answers.momento;
      case 'interesse':
        return answers.interesse;
      case 'carga':
        return answers.carga;
      default:
        return null;
    }
  })();

  const visibleOptions: Array<{
    value: string;
    label: string;
    description: string;
    stageTag?: string;
    stageTone?: JourneyStage;
  }> = (() => {
    if (currentStep.id === 'curso' && answers.campus) {
      return currentStep.options
        .filter((option) => getCourse(option.value as CourseId).campus === answers.campus)
        .map((option) => ({
          value: String(option.value),
          label: option.label,
          description: option.description,
        }));
    }
    if (currentStep.id === 'momento' && answers.course) {
      const courseId = answers.course;
      const maxYears = COURSE_MAX_YEARS[courseId];
      const regularYears = getCourseYears(courseId);
      const descByStage = new Map(
        currentStep.options.map((opt) => [opt.value as JourneyStage, opt.description])
      );
      return Array.from({ length: maxYears }, (_, index) => {
        const year = index + 1;
        const stage = computeJourneyStageFromYear(year, courseId) ?? 'meio';
        const baseDesc = descByStage.get(stage) ?? '';
        const description =
          year > regularYears ? `${baseDesc} ${text.legacyYearHint}` : baseDesc;
        return {
          value: String(year),
          label: fillTemplate(text.yearOption, { ano: year }),
          description,
          stageTag: text.stageLabels[stage],
          stageTone: stage,
        };
      });
    }
    return currentStep.options.map((option) => ({
      value: String(option.value),
      label: option.label,
      description: option.description,
    }));
  })();

  const optionGridClass =
    currentStep.id === 'campus' ||
    currentStep.id === 'interesse' ||
    (currentStep.id === 'momento' && visibleOptions.length === 4)
      ? styles.cols2
      : styles.cols3;

  const goNext = () => {
    advanceStep();
  };

  const goBack = () => {
    if (showResult) {
      setShowResult(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleApply = () => {
    if (answers.course && answers.momento && answers.interesse && answers.carga) {
      const year =
        answers.year ??
        (answers.momento === 'calouro' ? 1 : answers.momento === 'meio' ? 2 : COURSE_MAX_YEARS[answers.course]);
      setProfile(answers.course, year);
      setIsOpen(false);
    }
  };

  return (
    <div
      className={styles.modalOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeQuiz();
        }
      }}
      aria-modal="true"
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-quiz-title"
      >
        <div className={styles.modalHeader}>
          <div className={styles.headerTitleGroup}>
            <div className={styles.badge}>
              <Sparkles size={13} aria-hidden="true" />
              <span>{text.badge}</span>
            </div>
            <h2 id="welcome-quiz-title" className={styles.title}>
              {showResult ? text.resultTitle : text.title}
            </h2>
            <p className={styles.description}>
              {showResult ? text.resultDescription : text.description}
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuiz}
            className={styles.closeBtn}
            aria-label={text.closeAriaLabel}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {!showResult && (
          <div className={styles.progress} aria-hidden="true">
            {welcomeQuizSteps.map((step, index) => (
              <span
                key={step.id}
                className={`${styles.progressDot} ${index <= stepIndex ? styles.progressActive : ''}`}
              />
            ))}
          </div>
        )}

        {!showResult && (
          <div className={styles.stepContent} key={currentStep.id}>
            <span className={styles.stepCounter}>
              {fillTemplate(text.stepCounter, { atual: stepIndex + 1, total: totalSteps })}
            </span>
            <h3 className={styles.stepTitle}>{currentStep.title}</h3>
            <p className={styles.stepQuestion}>{currentStep.question}</p>

            <div
              className={`${styles.optionList} ${optionGridClass}`}
              role="radiogroup"
              aria-label={currentStep.title}
            >
              {visibleOptions.map((option) => {
                const isSelected = currentSelectedValue === option.value;
                return (
                  <button
                    key={String(option.value)}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`${styles.optionCard} ${isSelected ? styles.active : ''}`}
                    onClick={() => handleSelect(String(option.value))}
                  >
                    <span className={styles.optionHeader}>
                      <span className={styles.optionLabel}>{option.label}</span>
                      {option.stageTag && (
                        <span
                          className={`${styles.stageBadge} ${option.stageTone ? styles[`stage_${option.stageTone}`] : ''}`}
                        >
                          {option.stageTag}
                        </span>
                      )}
                    </span>
                    <span className={styles.optionDesc}>{option.description}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {showResult && recommendation && (
          <div className={styles.result}>
            <div className={styles.resultCol}>
              <div className={styles.resultBlock}>
                <div className={styles.resultBlockHeader}>
                  <Compass size={16} aria-hidden="true" />
                  <h3 className={styles.resultBlockTitle}>{text.sectionsTitle}</h3>
                </div>
                <ul className={styles.sectionList}>
                  {recommendation.sections.map((section) => (
                    <li key={section.href}>
                      <Link href={section.href} onClick={closeQuiz} className={styles.sectionLink}>
                        <span className={styles.sectionLabel}>{section.label}</span>
                        <span className={styles.sectionReason}>{section.reason}</span>
                        <ArrowRight size={14} className={styles.sectionArrow} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.resultCol}>
              <div className={styles.resultBlock}>
                <div className={styles.resultBlockHeader}>
                  <AlertTriangle size={16} aria-hidden="true" />
                  <h3 className={styles.resultBlockTitle}>{text.pitfallsTitle}</h3>
                </div>
                <ul className={styles.pitfallList}>
                  {recommendation.pitfalls.map((pitfall) => (
                    <li key={pitfall} className={styles.pitfallItem}>
                      {pitfall}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.balanceCard}>
                <div className={styles.balanceIconWrap}>
                  <HeartPulse size={18} aria-hidden="true" />
                </div>
                <div className={styles.balanceInfo}>
                  <span className={styles.balanceTitle}>{text.balanceTitle}</span>
                  <p className={styles.balanceText}>{recommendation.balanceMessage}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={styles.actions}>
          {!showResult && (
            <button type="button" onClick={closeQuiz} className={styles.skipBtn}>
              {text.skip}
            </button>
          )}
          <div className={styles.actionsRight}>
            {(stepIndex > 0 || showResult) && (
              <button type="button" onClick={goBack} className={styles.backBtn}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{text.back}</span>
              </button>
            )}
            {!showResult ? (
              <button
                type="button"
                onClick={goNext}
                className={styles.nextBtn}
                disabled={!isStepAnswered}
              >
                <span>{stepIndex === totalSteps - 1 ? text.finish : text.next}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <>
                <button type="button" onClick={restartQuiz} className={styles.restartBtn}>
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>{text.restart}</span>
                </button>
                <button type="button" onClick={handleApply} className={styles.saveBtn}>
                  <Check size={16} aria-hidden="true" />
                  <span>{text.apply}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
