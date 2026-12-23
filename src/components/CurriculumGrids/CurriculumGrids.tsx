'use client';

import React, { useState, useEffect } from 'react';
import { bsiCurriculumData, tadsCurriculumData } from '@/data/academic';
import { BookOpen, Layers, Award, Sparkles, CheckCircle, ExternalLink } from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import styles from './CurriculumGrids.module.scss';
import text from '@/content/ui/curriculumGrids.json';
import { fillTemplate } from '@/content/template';

function getSubjectCatalogUrl(code: string, semesterNumber: number, customUrl?: string): string {
  if (customUrl) return customUrl;
  const currentYear = new Date().getFullYear();
  const semesterPeriod = semesterNumber % 2 === 1 ? 1 : 2;

  if (code.startsWith('ELET') || code.startsWith('UNIV')) {
    return fillTemplate(text.catalog.general, { ano: currentYear, periodo: semesterPeriod });
  }

  return fillTemplate(text.catalog.subject, { ano: currentYear, periodo: semesterPeriod, codigo: code });
}

export function CurriculumGrids() {
  const { profile } = useStudentProfile();
  const [selectedCourse, setSelectedCourse] = useState<'bsi' | 'tads'>('bsi');

  useEffect(() => {
    // So BSI e TADS tem matriz cadastrada; os demais cursos mantem a grade escolhida
    if (profile.course === 'bsi' || profile.course === 'tads') {
      setSelectedCourse(profile.course);
    }
  }, [profile.course]);

  const activeCurriculum = selectedCourse === 'bsi' ? bsiCurriculumData : tadsCurriculumData;
  const callout = text.callouts[selectedCourse];

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerArea}>
        <div className={styles.headerBadge}>
          <BookOpen size={15} aria-hidden="true" />
          <span>{text.badge}</span>
        </div>
        <h2 className={styles.title}>{text.title}</h2>
        <p className={styles.subtitle}>
          {text.subtitle}
        </p>
      </div>

      {/* Seletor de Curso */}
      <div className={styles.tabButtons} role="tablist" aria-label={text.tabsAriaLabel}>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCourse === 'bsi'}
          className={`${styles.tabBtn} ${selectedCourse === 'bsi' ? styles.activeTab : ''}`}
          onClick={() => setSelectedCourse('bsi')}
        >
          {text.tabs.bsi}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCourse === 'tads'}
          className={`${styles.tabBtn} ${selectedCourse === 'tads' ? styles.activeTab : ''}`}
          onClick={() => setSelectedCourse('tads')}
        >
          {text.tabs.tads}
        </button>
      </div>

      {/* Grid de Semestres */}
      <div className={styles.semestersGrid}>
        {activeCurriculum.map((semester) => (
          <div key={semester.semesterNumber} className={styles.semesterCard}>
            <div className={styles.semesterHeader}>
              <h3 className={styles.semesterTitle}>{semester.semesterLabel}</h3>
              <span className={styles.creditsBadge}>{fillTemplate(text.semesterCredits, { creditos: semester.totalCredits })}</span>
            </div>

            <ul className={styles.subjectsList}>
              {semester.subjects.map((sub, idx) => {
                const catalogUrl = getSubjectCatalogUrl(sub.code, semester.semesterNumber, sub.catalogUrl);
                return (
                  <li key={`${sub.code}-${idx}`} className={styles.subjectRow}>
                    <a
                      href={catalogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.subjectLink}
                      title={fillTemplate(text.subjectTitle, { codigo: sub.code })}
                    >
                      <div className={styles.subjectInfo}>
                        <span className={styles.subjectCode}>
                          {sub.code}
                          <ExternalLink size={10} className={styles.externalIcon} aria-hidden="true" />
                        </span>
                        <span className={styles.subjectName} title={sub.name}>
                          {sub.name}
                        </span>
                      </div>

                      <div className={styles.subjectMeta}>
                        {sub.type === 'eletiva' && (
                          <span className={`${styles.typeTag} ${styles.eletiva}`}>{text.types.eletiva}</span>
                        )}
                        {sub.type === 'extensao' && (
                          <span className={`${styles.typeTag} ${styles.extensao}`}>{text.types.extensao}</span>
                        )}
                        {sub.type === 'pratica' && (
                          <span className={`${styles.typeTag} ${styles.pratica}`}>{text.types.pratica}</span>
                        )}
                        <span className={styles.subjectCredits}>{fillTemplate(text.subjectCredits, { creditos: sub.credits })}</span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Callouts com Regras Específicas por Curso */}
      <div className={styles.curriculumCallout}>
        <h4>{callout.title}</h4>
        <p>
          {callout.description}
        </p>
        <ul>
          {callout.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
