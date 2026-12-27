'use client';

import React from 'react';
import { JourneyGuidePage } from '@/components/layout/JourneyGuidePage/JourneyGuidePage';
import { getPageTopics } from '@/data/contentCatalog';
import { useGuidePage } from '@/content/useGuidePage';
import styles from './carreira.module.scss';

const careerTopics = getPageTopics('carreira');

export default function CarreiraPage() {
  const content = useGuidePage('carreira');
  return <JourneyGuidePage content={content} topics={careerTopics} pageContext="carreira" className={styles.page} />;
}
