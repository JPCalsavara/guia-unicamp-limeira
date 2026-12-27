'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { muralCategories, muralSortOptions } from '@/data/mural';
import styles from './mural.module.scss';
import text from '@/content/ui/mural.json';

interface MuralFiltersProps {
  searchTerm: string;
  category: string;
  sortId: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export function MuralFilters({
  searchTerm,
  category,
  sortId,
  onSearchChange,
  onCategoryChange,
  onSortChange
}: MuralFiltersProps) {
  return (
    <section className={styles.filters} aria-label={text.filters.ariaLabel}>
      <div className={styles.filtersRow}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="text"
            className={styles.searchInput}
            placeholder={text.filters.placeholder}
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label={text.filters.inputAriaLabel}
          />
        </div>

        <div className={styles.selectGroup}>
          <label htmlFor="mural-filtro-categoria" className={styles.selectLabel}>
            {text.form.categoryLabel}
          </label>
          <select
            id="mural-filtro-categoria"
            className={styles.select}
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            {muralCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.selectGroup}>
          <label htmlFor="mural-filtro-ordenacao" className={styles.selectLabel}>
            {text.filters.sortLabel}
          </label>
          <select
            id="mural-filtro-ordenacao"
            className={styles.select}
            value={sortId}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {muralSortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
