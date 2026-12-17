import React from 'react';
import { careerProjectsData } from '@/data/careerExpanded';
import sectionStyles from '@/components/layout/ContentSection/ContentSection.module.scss';
import skillStyles from '@/components/blocks/SkillCards/SkillCards.module.scss';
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
          <div className={styles.projectCardsGrid} role="list" aria-label={`Projetos de ${cat.category}`}>
            {cat.projects.map((proj, pIdx) => (
              <article key={pIdx} className={styles.projectCard} role="listitem">
                <div className={styles.projectCardHeader}>
                  <h4 className={styles.projectCardTitle}>{proj.title}</h4>
                  <span className={styles.projectLevelBadge}>{proj.level}</span>
                </div>
                <p className={styles.projectCardDesc}>{proj.description}</p>
                <div
                  className={skillStyles.skillTagsRow}
                  style={{ marginTop: 'auto', paddingTop: '0.5rem' }}
                  aria-label="Tecnologias utilizadas"
                >
                  {proj.tools.map((t, i) => (
                    <span key={i} className={skillStyles.skillTag}>
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
