'use client';

import React from 'react';
import { JourneyGuidePage } from '@/components/layout/JourneyGuidePage/JourneyGuidePage';
import { getPageTopics } from '@/data/contentCatalog';
import { getGuidePage } from '@/content';
import styles from './academico.module.scss';

const content = getGuidePage('academico');
const academicTopics = getPageTopics('academico');

export default function AcademicoPage() {
  return <JourneyGuidePage content={content} topics={academicTopics} pageContext="academico" className={styles.page} />;
}
