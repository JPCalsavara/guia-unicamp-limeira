'use client';

import React, { useState } from 'react';
import { organizationsData, Organization } from '@/data/organizations';
import { ExternalLink, Instagram, Globe, Users, Linkedin, PlayCircle, CalendarClock, ClipboardList } from 'lucide-react';
import styles from './OrganizationDirectory.module.scss';
import { VideoModal } from './VideoModal';
import content from '@/content/data/organizations.json';
import text from '@/content/ui/organizationDirectory.json';
import { fillTemplate } from '@/content/template';

interface CategoryConfig {
  key: Organization['category'];
  id: string;
  label: string;
  subtitle: string;
}

const CATEGORY_CONFIGS: CategoryConfig[] = content.categories as CategoryConfig[];

export function OrganizationDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeVideoOrg, setActiveVideoOrg] = useState<Organization | null>(null);

  const visibleConfigs = selectedCategory === 'all'
    ? CATEGORY_CONFIGS
    : CATEGORY_CONFIGS.filter((cfg) => cfg.key === selectedCategory);

  return (
    <div className={styles.wrapper}>
      {/* Botões de Filtro */}
      <div className={styles.filtersArea} role="group" aria-label={text.filtersAriaLabel}>
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`${styles.filterButton} ${selectedCategory === 'all' ? styles.filterActive : ''}`}
          aria-pressed={selectedCategory === 'all'}
        >
          {text.all}
        </button>
        {CATEGORY_CONFIGS.map((cfg) => (
          <button
            key={cfg.key}
            type="button"
            onClick={() => setSelectedCategory(cfg.key)}
            className={`${styles.filterButton} ${selectedCategory === cfg.key ? styles.filterActive : ''}`}
            aria-pressed={selectedCategory === cfg.key}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      {/* Seções por Categoria */}
      {visibleConfigs.map((cfg) => {
        const orgs = organizationsData.filter((org) => org.category === cfg.key);
        if (orgs.length === 0) return null;

        return (
          <section key={cfg.key} id={cfg.id} className={styles.categorySection}>
            <div className={styles.categoryHeader}>
              <div className={styles.categoryTitleArea}>
                <h3 className={styles.categoryTitle}>{cfg.label}</h3>
                <p className={styles.categorySubtitle}>{cfg.subtitle}</p>
              </div>
              <span className={styles.categoryCount}>
                {fillTemplate(orgs.length === 1 ? text.countOne : text.countMany, { total: orgs.length })}
              </span>
            </div>

            <div className={styles.grid}>
              {orgs.map((org: Organization) => (
                <div key={org.id} className={`${styles.card} ${styles[`card_${org.category}`] || ''}`}>
                  <div className={styles.cardHeader}>
                    <span className={`${styles.categoryBadge} ${styles[`cat_${org.category}`] || ''}`}>
                      {org.categoryLabel}
                    </span>
                    <Users size={18} className={styles.orgIcon} aria-hidden="true" />
                  </div>

                  <h4 className={styles.orgName}>{org.name}</h4>
                  <p className={styles.orgDesc}>{org.description}</p>

                  {org.recruitmentPeriod && (
                    <span className={styles.recruitmentPeriod}>
                      <CalendarClock size={13} aria-hidden="true" />
                      <span>{org.recruitmentPeriod}</span>
                    </span>
                  )}

                  <div className={styles.cardFooter}>
                    {org.youtubeId && (
                      <button
                        type="button"
                        onClick={() => setActiveVideoOrg(org)}
                        className={styles.pitchButton}
                        aria-label={fillTemplate(text.pitch.ariaLabel, { nome: org.name })}
                      >
                        <PlayCircle size={14} aria-hidden="true" />
                        <span>{text.pitch.label}</span>
                      </button>
                    )}
                    {org.recruitmentUrl && (
                      <a
                        href={org.recruitmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.recruitmentButton}
                        title={fillTemplate(text.recruitment.title, { nome: org.name })}
                        aria-label={fillTemplate(text.recruitment.ariaLabel, { nome: org.name })}
                      >
                        <ClipboardList size={14} aria-hidden="true" />
                        <span>{text.recruitment.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    {org.instagramUrl && (
                      <a
                        href={org.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkButton}
                        title={fillTemplate(text.instagram.title, { nome: org.name })}
                        aria-label={fillTemplate(text.instagram.ariaLabel, { nome: org.name })}
                      >
                        <Instagram size={14} aria-hidden="true" />
                        <span>{text.instagram.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    {org.linkedinUrl && (
                      <a
                        href={org.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkButtonLinkedin}
                        title={fillTemplate(text.linkedin.title, { nome: org.name })}
                        aria-label={fillTemplate(text.linkedin.ariaLabel, { nome: org.name })}
                      >
                        <Linkedin size={14} aria-hidden="true" />
                        <span>{text.linkedin.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    {org.websiteUrl && (
                      <a
                        href={org.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkButtonWebsite}
                        title={fillTemplate(text.website.title, { nome: org.name })}
                        aria-label={fillTemplate(text.website.ariaLabel, { nome: org.name })}
                      >
                        <Globe size={14} aria-hidden="true" />
                        <span>{text.website.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {activeVideoOrg?.youtubeId && (
        <VideoModal
          isOpen={activeVideoOrg !== null}
          onClose={() => setActiveVideoOrg(null)}
          youtubeId={activeVideoOrg.youtubeId}
          title={fillTemplate(text.pitch.modalTitle, { nome: activeVideoOrg.name })}
        />
      )}
    </div>
  );
}
