'use client';

import React from 'react';
import { JourneyGuidePage } from '@/components/layout/JourneyGuidePage/JourneyGuidePage';
import { getPageTopics } from '@/data/contentCatalog';
import { useGuidePage } from '@/content/useGuidePage';
import styles from './academico.module.scss';

const academicTopics = getPageTopics('academico');

export default function AcademicoPage() {
  const content = useGuidePage('academico');
  return <JourneyGuidePage content={content} topics={academicTopics} pageContext="academico" className={styles.page} />;
}
