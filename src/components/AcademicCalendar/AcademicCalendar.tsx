'use client';

import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Search,
  ExternalLink,
  Clock,
  AlertTriangle,
  BookOpen,
  FileText
} from 'lucide-react';
import {
  academicMilestonesData,
  canonicalAcademicResources,
  MilestoneCategory,
  AcademicMilestone
} from '@/data/academicCalendar';
import styles from './AcademicCalendar.module.scss';
import text from '@/content/ui/academicCalendar.json';
import { fillTemplate } from '@/content/template';

interface CategoryFilterOption {
  key: string;
  label: string;
}

const CATEGORY_OPTIONS: CategoryFilterOption[] = text.categories;

export function AcademicCalendar() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredMilestones = useMemo(() => {
    return academicMilestonesData.filter((milestone: AcademicMilestone) => {
      const matchesCategory =
        selectedCategory === 'all' || milestone.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      const titleMatch = milestone.title.toLowerCase().includes(query);
      const descMatch = milestone.description.toLowerCase().includes(query);
      const periodMatch = milestone.typicalPeriod.toLowerCase().includes(query);
      const guidanceMatch = milestone.actionGuidance.toLowerCase().includes(query);

      return titleMatch || descMatch || periodMatch || guidanceMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className={styles.wrapper} id="painel-calendario-academico">
      <div className={styles.canonicalHeader}>
        <div className={styles.canonicalTitleArea}>
          <h3 className={styles.canonicalTitle}>
            <Calendar size={20} aria-hidden="true" />
            {text.canonical.title}
          </h3>
          <p className={styles.canonicalSubtitle}>
            {text.canonical.subtitle}
          </p>
        </div>

        <div className={styles.canonicalGrid}>
          {canonicalAcademicResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.canonicalCard}
              title={fillTemplate(text.canonical.cardTitle, { titulo: resource.title })}
            >
              <div>
                <div className={styles.canonicalCardHeader}>
                  <span className={styles.canonicalCardTitle}>{resource.title}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </div>
                <p className={styles.canonicalCardDesc}>{resource.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className={styles.controlsArea}>
        <div className={styles.searchBox}>
          <Search size={16} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="text"
            className={styles.searchInput}
            placeholder={text.search.placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={text.search.ariaLabel}
          />
        </div>

        <div className={styles.filtersBar} role="group" aria-label={text.filtersAriaLabel}>
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`${styles.filterBtn} ${selectedCategory === opt.key ? styles.filterActive : ''}`}
              onClick={() => setSelectedCategory(opt.key)}
              aria-pressed={selectedCategory === opt.key}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <span className={styles.resultsCount}>
          {fillTemplate(text.resultsCount, { visiveis: filteredMilestones.length, total: academicMilestonesData.length })}
        </span>
      </div>

      {filteredMilestones.length === 0 ? (
        <div className={styles.emptyState}>
          {text.empty}
        </div>
      ) : (
        <div className={styles.milestonesGrid}>
          {filteredMilestones.map((milestone) => (
            <article key={milestone.id} className={styles.milestoneCard}>
              <div className={styles.cardTop}>
                <div className={styles.cardHeader}>
                  <span className={styles.categoryTag}>{milestone.categoryLabel}</span>
                  <span className={styles.periodBadge}>
                    <Clock size={12} aria-hidden="true" />
                    {text.card.period}
                  </span>
                </div>

                <h4 className={styles.milestoneTitle}>{milestone.title}</h4>
                <p className={styles.milestoneDesc}>{milestone.description}</p>

                <div className={styles.guidanceBox}>
                  <span className={styles.boxLabel}>{text.card.typicalPeriod}</span>
                  <span className={styles.boxText}>{milestone.typicalPeriod}</span>
                </div>

                <div className={styles.guidanceBox}>
                  <span className={styles.boxLabel}>{text.card.actionGuidance}</span>
                  <span className={styles.boxText}>{milestone.actionGuidance}</span>
                </div>

                <div className={styles.riskBox}>
                  <span className={styles.riskLabel}>
                    <AlertTriangle size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} aria-hidden="true" />
                    {text.card.criticalRisk}
                  </span>
                  <span className={styles.boxText}>{milestone.criticalRisk}</span>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <a
                  href={milestone.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.officialLink}
                >
                  {text.card.officialLink}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
