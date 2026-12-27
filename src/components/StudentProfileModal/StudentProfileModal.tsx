'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Sparkles, Check, RotateCcw, FileText, ArrowRight } from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import {
  CourseId,
  COURSE_NAMES,
  COURSE_SHORT_NAMES,
  COURSE_MAX_YEARS,
  computeJourneyStageFromYear,
} from '@/types/studentProfile';
import { CAMPUSES, getCourse, getCoursesByCampus, getCourseYears, type CampusId } from '@/data/courses';
import { OPEN_WELCOME_QUIZ_EVENT } from '@/components/WelcomeQuizModal/WelcomeQuizModal';
import { resolveIcon, type IconKey } from '@/content/icons';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/profileModal.json';
import styles from './StudentProfileModal.module.scss';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StudentProfileModal({ isOpen, onClose }: StudentProfileModalProps) {
  const { profile, setProfile, clearProfile } = useStudentProfile();
  const [selectedCampus, setSelectedCampus] = useState<CampusId>('ft');
  const [selectedCourse, setSelectedCourse] = useState<CourseId>('bsi');
  const [selectedYear, setSelectedYear] = useState<number>(1);

  useEffect(() => {
    if (profile.course) {
      setSelectedCourse(profile.course);
      setSelectedCampus(getCourse(profile.course).campus);
    }
    if (profile.year) {
      setSelectedYear(profile.year);
    } else if (profile.semester) {
      const derived = Math.min(Math.max(1, Math.ceil(profile.semester / 2)), COURSE_MAX_YEARS[profile.course || 'bsi']);
      setSelectedYear(derived);
    }
  }, [profile, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxYears = COURSE_MAX_YEARS[selectedCourse];
  const regularYears = getCourseYears(selectedCourse);
  const validYear = Math.min(selectedYear, maxYears);

  // O campus so filtra a lista; ao trocar, o primeiro curso do campus fica selecionado
  const handleSelectCampus = (campus: CampusId) => {
    setSelectedCampus(campus);
    if (getCourse(selectedCourse).campus !== campus) {
      handleSelectCourse(getCoursesByCampus(campus)[0].id);
    }
  };

  const handleSelectCourse = (course: CourseId) => {
    setSelectedCourse(course);
    if (selectedYear > COURSE_MAX_YEARS[course]) {
      setSelectedYear(COURSE_MAX_YEARS[course]);
    }
  };

  const currentStage = computeJourneyStageFromYear(validYear, selectedCourse);

  const stageMeta = text.stages[currentStage ?? 'formando'];
  const StageIcon = resolveIcon(stageMeta.icon as IconKey);

  const handleSave = () => {
    setProfile(selectedCourse, validYear);
    onClose();
  };

  const handleClear = () => {
    clearProfile();
    setSelectedCampus('ft');
    setSelectedCourse('bsi');
    setSelectedYear(1);
    onClose();
  };

  const handleRetakeQuiz = () => {
    onClose();
    window.dispatchEvent(new CustomEvent(OPEN_WELCOME_QUIZ_EVENT));
  };

  return (
    <div
      className={styles.modalOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      aria-modal="true"
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-profile-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <div className={styles.headerTitleGroup}>
            <div className={styles.badge}>
              <Sparkles size={13} aria-hidden="true" />
              <span>{text.badge}</span>
            </div>
            <h2 id="student-profile-modal-title" className={styles.title}>
              {text.title}
            </h2>
            <p className={styles.description}>
              {text.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label={text.closeAriaLabel}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.modalColumns}>
          <div className={styles.modalCol}>
            {/* Escolha do Campus, usada apenas para filtrar os cursos */}
            <div className={styles.section}>
              <label className={styles.sectionLabel}>{text.campus.label}</label>
              <div className={styles.campusTabs} role="radiogroup" aria-label={text.campus.ariaLabel}>
                {CAMPUSES.map((campus) => {
                  const isSelected = selectedCampus === campus.id;
                  return (
                    <button
                      key={campus.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`${styles.campusTab} ${isSelected ? styles.active : ''}`}
                      onClick={() => handleSelectCampus(campus.id)}
                    >
                      <span className={styles.campusShort}>{campus.shortName}</span>
                      <span className={styles.campusFull}>{campus.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Escolha do Curso */}
            <div className={styles.section}>
              <label className={styles.sectionLabel}>{text.course.label}</label>
              <div className={styles.courseGrid} role="radiogroup" aria-label={text.course.ariaLabel}>
                {getCoursesByCampus(selectedCampus).map(({ id: courseId }) => {
                  const isSelected = selectedCourse === courseId;
                  return (
                    <button
                      key={courseId}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`${styles.courseCard} ${isSelected ? styles.active : ''}`}
                      onClick={() => handleSelectCourse(courseId)}
                    >
                      <span className={styles.courseShort}>{COURSE_SHORT_NAMES[courseId]}</span>
                      {COURSE_NAMES[courseId] !== COURSE_SHORT_NAMES[courseId] && (
                        <span className={styles.courseFull}>{COURSE_NAMES[courseId]}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <Link href={`/cursos/${selectedCourse}`} onClick={onClose} className={styles.coursePageLink}>
              <span>{fillTemplate(text.coursePageLink, { sigla: COURSE_SHORT_NAMES[selectedCourse] })}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.modalCol}>
            {/* Escolha do Ano */}
            <div className={styles.section}>
              <label className={styles.sectionLabel}>{text.year.label}</label>
              <div
                className={styles.yearGrid}
                role="group"
                aria-label={text.year.ariaLabel}
                style={{ '--year-columns': Math.max(4, maxYears) } as React.CSSProperties}
              >
                {Array.from({ length: maxYears }, (_, i) => i + 1).map((year) => {
                  const isSelected = validYear === year;
                  const yearStage = computeJourneyStageFromYear(year, selectedCourse);
                  const stageTag = text.year.stageTags[yearStage ?? 'meio'];
                  return (
                    <button
                      key={year}
                      type="button"
                      className={`${styles.yearBtn} ${isSelected ? styles.active : ''}`}
                      onClick={() => setSelectedYear(year)}
                      aria-pressed={isSelected}
                    >
                      <span className={styles.yearTitle}>{fillTemplate(text.year.option, { ano: year })}</span>
                      <span className={styles.yearSubtitle}>{stageTag}</span>
                    </button>
                  );
                })}
              </div>
              {maxYears > regularYears && (
                <p className={styles.yearLegacyNote}>
                  {fillTemplate(text.year.legacyNote, { ano: maxYears })}
                </p>
              )}
            </div>

            {/* Card Informativo do Estágio */}
            <div className={styles.stageCard}>
              <div className={styles.stageIconWrap}>
                <StageIcon size={20} aria-hidden="true" />
              </div>
              <div className={styles.stageInfo}>
                <span className={styles.stageTitle}>{stageMeta.title}</span>
                <span className={styles.stageDesc}>{stageMeta.description}</span>
              </div>
            </div>

            {/* Refazer o Diagnostico de Perfil */}
            <button
              type="button"
              onClick={handleRetakeQuiz}
              className={styles.retakeQuizBtn}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>{text.retakeQuiz}</span>
            </button>

            {/* Banner do Formulário de Pesquisa Discente */}
            <div className={styles.surveyBanner}>
              <div className={styles.surveyBannerText}>
                <span className={styles.surveyBannerTitle}>{text.survey.title}</span>
                <span className={styles.surveyBannerDesc}>
                  {text.survey.description}
                </span>
              </div>
              <Link
                href={text.survey.href}
                onClick={onClose}
                className={styles.surveyBannerBtn}
              >
                <FileText size={14} aria-hidden="true" />
                <span>{text.survey.button}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Ações */}
        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearBtn}
          >
            {text.clear}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className={styles.saveBtn}
          >
            <Check size={16} aria-hidden="true" />
            <span>{text.save}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
