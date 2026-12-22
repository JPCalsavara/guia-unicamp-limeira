'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Compass, FlaskConical, Award, ArrowRight } from 'lucide-react';
import { audienceProfiles, type AudienceProfileId } from '@/data/audienceProfiles';
import styles from './AudienceAxisBar.module.scss';
import text from '@/content/ui/audienceAxisBar.json';

const profileIcons: Record<AudienceProfileId, React.ReactNode> = {
  'futuro-ingressante': <Compass size={22} aria-hidden="true" />,
  calouro: <GraduationCap size={22} aria-hidden="true" />,
  'aluno-regular': <FlaskConical size={22} aria-hidden="true" />,
  formando: <Award size={22} aria-hidden="true" />,
};

export function AudienceAxisBar() {
  return (
    <section className={styles.wrapper} aria-labelledby="audience-axis-title">
      <div className={styles.intro}>
        <span className={styles.badge}>{text.badge}</span>
        <h2 id="audience-axis-title" className={styles.title}>
          {text.title}
        </h2>
        <p className={styles.subtitle}>
          {text.subtitle}
        </p>
      </div>

      <ul className={styles.grid} role="group" aria-label={text.listAriaLabel}>
        {audienceProfiles.map((profile) => {
          const firstAnchor = profile.anchors[0];
          return (
            <li key={profile.id} className={styles.item}>
              <Link href={firstAnchor.href} className={styles.card}>
                <span className={styles.icon}>{profileIcons[profile.id]}</span>
                <span className={styles.label}>{profile.label}</span>
                <span className={styles.summary}>{profile.summary}</span>
                <span className={styles.axis}>{profile.themeAxis}</span>
                <span className={styles.action}>
                  <span>{firstAnchor.title}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
