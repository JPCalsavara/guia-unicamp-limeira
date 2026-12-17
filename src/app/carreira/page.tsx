'use client';

import React from 'react';
import { JourneyGuidePage } from '@/components/layout/JourneyGuidePage/JourneyGuidePage';
import { getPageTopics } from '@/data/contentCatalog';
import { getGuidePage } from '@/content';
import styles from './carreira.module.scss';

const content = getGuidePage('carreira');
const careerTopics = getPageTopics('carreira');

export default function CarreiraPage() {
  return <JourneyGuidePage content={content} topics={careerTopics} pageContext="carreira" className={styles.page} />;
}
