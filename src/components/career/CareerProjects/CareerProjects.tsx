import React from 'react';
import { careerProjectsData } from '@/data/careerExpanded';
import sectionStyles from '@/components/layout/ContentSection/ContentSection.module.scss';
import { Cards } from '@/components/blocks/Cards/Cards';
import styles from './CareerProjects.module.scss';

// Catalogo de projetos de portfolio por categoria, lido de src/data/careerExpanded.
export function CareerProjects() {
  return (
    <div>
      {careerProjectsData.map((cat, idx) => (
        <div key={idx}>
          <div>
            <h3>{cat.category}</h3>
            <p className={sectionStyles.cardSubtitle} style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
              {cat.description}
            </p>
          </div>
          <Cards
            headingLevel="h4"
            items={cat.projects.map((proj) => ({
              badge: { label: proj.level, tone: 'neutral' },
              title: proj.title,
              text: proj.description,
              tags: proj.tools,
            }))}
          />
        </div>
      ))}
    </div>
  );
}
