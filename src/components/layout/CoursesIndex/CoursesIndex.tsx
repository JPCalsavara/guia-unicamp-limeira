'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader/PageHeader';
import { usePreferences } from '@/modules/preferences';
import { getCoursesIndex } from '@/content';
import { CAMPUSES, getCoursesByCampus } from '@/data/courses';
import styles from './CoursesIndex.module.scss';

const content = getCoursesIndex();

// Lista das paginas de curso agrupadas por campus, com destaque para o curso salvo.
export function CoursesIndex() {
  const { profile } = usePreferences();

  return (
    <div className={styles.container}>
      <PageHeader content={content.header} />

      {CAMPUSES.map((campus) => (
        <section key={campus.id} className={styles.campus} aria-labelledby={`campus-${campus.id}`}>
          <h2 id={`campus-${campus.id}`} className={styles.campusTitle}>
            <span className={styles.campusShort}>{campus.shortName}</span>
            {campus.name}
          </h2>
          <ul className={styles.grid} aria-label={content.listAriaLabel.replace('{campus}', campus.name)}>
            {getCoursesByCampus(campus.id).map((course) => {
              const isSelected = profile.course === course.id;
              return (
                <li key={course.id}>
                  <Link
                    href={`/cursos/${course.id}`}
                    className={`${styles.card} ${isSelected ? styles.selected : ''}`}
                    aria-current={isSelected ? 'true' : undefined}
                  >
                    {isSelected && <span className={styles.selectedTag}>{content.selectedLabel}</span>}
                    <span className={styles.courseName}>{course.name}</span>
                    <span className={styles.open}>
                      <span>{content.openLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
