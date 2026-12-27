'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { linksData, linkCategories, ResourceLink, LinkCategory } from '@/data/links';
import { CAMPUSES, COURSES } from '@/data/courses';
import { PROJECT_SUPPORT_EMAIL } from '@/data/contacts';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/linksPage.json';
import { Link2, Search, ExternalLink, ArrowRight, MessageSquare, HelpCircle } from 'lucide-react';
import { DocSidebar } from '@/components/DocSidebar/DocSidebar';
import { getPageTopics } from '@/data/contentCatalog';
import styles from './links.module.scss';

const linksTopics = getPageTopics('links');

const categoryMeta = new Map(linkCategories.map((category) => [category.id, category]));
const categoryOrder: LinkCategory[] = linkCategories.map((category) => category.id);
const campusById = new Map(CAMPUSES.map((campus) => [campus.id, campus]));

interface InternalCourseLink {
  id: string;
  title: string;
  description: string;
  href: string;
  badge: string;
}

const internalCourseLinks: InternalCourseLink[] = [
  {
    id: 'cursos-indice-geral',
    title: text.coursesSection.indexCardTitle,
    description: text.coursesSection.indexCardDescription,
    href: '/cursos',
    badge: text.coursesSection.indexCardBadge,
  },
  ...COURSES.map((course) => {
    const campus = campusById.get(course.campus);
    return {
      id: `curso-${course.id}`,
      title: course.name,
      description: fillTemplate(text.coursesSection.courseDescription, {
        unidade: campus?.name ?? course.campus.toUpperCase(),
        semestres: course.durationSemesters,
      }),
      href: `/cursos/${course.id}`,
      badge: campus?.shortName ?? course.campus.toUpperCase(),
    };
  }),
];

export default function LinksPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: text.filters.all },
    { key: 'cursos', label: text.coursesSection.filterLabel },
    ...linkCategories.map((category) => ({ key: category.id, label: category.filterLabel })),
  ];

  const showCoursesSection = selectedCategory === 'all' || selectedCategory === 'cursos';
  const activeCategories: LinkCategory[] = selectedCategory === 'all'
    ? categoryOrder
    : selectedCategory === 'cursos'
      ? []
      : [selectedCategory as LinkCategory];

  const filterCourseItem = (item: InternalCourseLink) => {
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      item.badge.toLowerCase().includes(term)
    );
  };

  const filteredCourseLinks = showCoursesSection ? internalCourseLinks.filter(filterCourseItem) : [];

  const filterItem = (item: ResourceLink) => {
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      Boolean(item.badge && item.badge.toLowerCase().includes(term))
    );
  };

  const totalMatches =
    filteredCourseLinks.length +
    linksData.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesCategory && filterItem(item);
    }).length;

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.pageHeader}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.headerBadge}>
            <Link2 size={16} />
            <span>{text.header.badge}</span>
          </div>

          <h1 className={styles.pageTitle}>
            {text.header.title}
          </h1>

          <p className={styles.pageDescription}>
            {text.header.description}
          </p>
        </motion.div>

        {/* Banner de Contato e Reporte de Links Quebrados */}
        <div className={styles.reportBanner}>
          <MessageSquare size={18} className={styles.reportIcon} aria-hidden="true" />
          <p className={styles.reportText}>
            {text.report.before} <strong>{PROJECT_SUPPORT_EMAIL}</strong> {text.report.after}
          </p>
        </div>

        {/* Banner de Duvidas e Atendimento */}
        <div id="duvidas" className={styles.duvidasBanner}>
          <div className={styles.duvidasInfo}>
            <HelpCircle size={20} className={styles.duvidasIcon} aria-hidden="true" />
            <div className={styles.duvidasTexts}>
              <strong className={styles.duvidasTitle}>{text.duvidas.title}</strong>
              <p className={styles.duvidasDesc}>
                {text.duvidas.description}
              </p>
            </div>
          </div>
          <Link href={text.duvidas.href} className={styles.duvidasBtn}>
            <span>{text.duvidas.action}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Conteúdo com Barra Lateral Esquerda */}
      <div className={styles.contentWithSidebar}>
        <aside className={styles.sidebarAside}>
          <DocSidebar topics={linksTopics} title={text.sidebarTitle} />
        </aside>

        <div className={styles.mainContentArea}>
          {/* Barra de Busca e Filtros */}
          <section className={styles.filterSection} aria-label={text.filters.ariaLabel}>
            <div className={styles.searchBar}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <input
                id="search-resources-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={text.filters.placeholder}
                className={styles.searchInput}
                aria-label={text.filters.inputAriaLabel}
              />
            </div>

            <div className={styles.categoryFilters} role="group" aria-label={text.filters.groupAriaLabel}>
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`${styles.filterBtn} ${selectedCategory === cat.key ? styles.filterActive : ''}`}
                  aria-pressed={selectedCategory === cat.key}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div
              role="status"
              aria-live="polite"
              style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}
            >
              {fillTemplate(text.filters.status, { total: totalMatches })}
            </div>
          </section>

          {/* Seção Interna de Páginas dos Cursos FT e FCA */}
          {filteredCourseLinks.length > 0 && (
            <section id="categoria-cursos" className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <h2 className={styles.categoryTitle}>{text.coursesSection.title}</h2>
                <p className={styles.categorySubtitle}>{text.coursesSection.subtitle}</p>
              </div>

              <div
                className={styles.linksGrid}
                aria-label={fillTemplate(text.categoryAriaLabel, { categoria: text.coursesSection.title })}
              >
                {filteredCourseLinks.map((courseLink) => (
                  <Link
                    key={courseLink.id}
                    href={courseLink.href}
                    className={`${styles.linkCard} ${styles.card_matricula}`}
                  >
                    <div className={styles.cardHeader}>
                      <span className={`${styles.badge} ${styles.badge_matricula}`}>
                        {courseLink.badge}
                      </span>
                      <ArrowRight size={16} className={styles.extIcon} aria-hidden="true" />
                    </div>

                    <h3 className={styles.cardTitle}>{courseLink.title}</h3>
                    <p className={styles.cardDesc}>{courseLink.description}</p>
                    <span className={styles.urlDomain}>{courseLink.href}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Seções por Categoria */}
          {activeCategories.map((catKey) => {
            const items = linksData
              .filter((item) => item.category === catKey)
              .filter(filterItem);

            if (items.length === 0) return null;

            const meta = categoryMeta.get(catKey) ?? { label: catKey, subtitle: '' };

            return (
              <section key={catKey} id={`categoria-${catKey}`} className={styles.categorySection}>
                <div className={styles.categoryHeader}>
                  <h2 className={styles.categoryTitle}>{meta.label}</h2>
                  {meta.subtitle && <p className={styles.categorySubtitle}>{meta.subtitle}</p>}
                </div>

                <div className={styles.linksGrid} aria-label={fillTemplate(text.categoryAriaLabel, { categoria: meta.label })}>
                  {items.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.linkCard} ${styles[`card_${link.category.replace('-', '_')}`] || ''}`}
                      aria-label={fillTemplate(text.externalAriaLabel, { titulo: link.title })}
                    >
                      <div className={styles.cardHeader}>
                        {link.badge && (
                          <span className={`${styles.badge} ${styles[`badge_${link.category.replace('-', '_')}`] || ''}`}>
                            {link.badge}
                          </span>
                        )}
                        <ExternalLink size={16} className={styles.extIcon} aria-hidden="true" />
                      </div>

                      <h3 className={styles.cardTitle}>{link.title}</h3>
                      <p className={styles.cardDesc}>{link.description}</p>
                      <span className={styles.urlDomain}>{link.url}</span>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}

          {totalMatches === 0 && (
            <div className={styles.emptyState}>
              <p>{text.empty}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
