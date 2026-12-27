'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Eye, Type, X, RotateCcw, Accessibility, Ear } from 'lucide-react';
import { VLibras } from '../VLibras/VLibras';
import { usePreferences } from '@/modules/preferences';
import type { ColorFilterOption, FontSizeOption } from '@/modules/preferences/types';
import text from '@/content/ui/accessibility.json';
import styles from './AccessibilityWidget.module.scss';

const fontSizeOptions = text.fontSize.options as { value: FontSizeOption; label: string }[];
const colorFilterOptions = text.colorFilter.options as { value: ColorFilterOption; label: string }[];

// Tipos reexportados a partir do modulo de preferencias, unica fonte de verdade.
export type { FontSizeOption, ColorFilterOption } from '@/modules/preferences';

export function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    fontSize,
    setFontSize,
    colorFilter,
    setColorFilter,
    vlibrasActive,
    toggleVlibras,
    resetAccessibility,
  } = usePreferences();
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleFontSizeChange = setFontSize;
  const handleColorFilterChange = setColorFilter;
  const handleToggleVlibras = toggleVlibras;
  const handleReset = resetAccessibility;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* SVG de filtros para daltonismo */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="protanopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.567, 0.433, 0, 0, 0  0.558, 0.442, 0, 0, 0  0, 0.242, 0.758, 0, 0  0, 0, 0, 1, 0"
            />
          </filter>
          <filter id="deuteranopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.625, 0.375, 0, 0, 0  0.7, 0.3, 0, 0, 0  0, 0.3, 0.7, 0, 0  0, 0, 0, 1, 0"
            />
          </filter>
          <filter id="tritanopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.95, 0.05, 0, 0, 0  0, 0.433, 0.567, 0, 0  0, 0.475, 0.525, 0, 0  0, 0, 0, 1, 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Botao flutuante */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={styles.floatingTrigger}
        aria-label={isOpen ? text.trigger.close : text.trigger.open}
        aria-expanded={isOpen}
        aria-controls="accessibility-dialog"
      >
        <Accessibility size={26} aria-hidden="true" />
      </button>

      {/* Integracao com VLibras sob demanda */}
      <VLibras enabled={vlibrasActive} />

      {/* Modal Dialog */}
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div
            id="accessibility-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessibility-panel-title"
            className={styles.dialog}
          >
            <div className={styles.header}>
              <div className={styles.titleArea}>
                <Accessibility size={22} className={styles.titleIcon} aria-hidden="true" />
                <h2 id="accessibility-panel-title" className={styles.panelTitle}>
                  {text.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className={styles.closeButton}
                aria-label={text.closeAriaLabel}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Escala de Fontes */}
            <div className={styles.section}>
              <div className={styles.titleArea}>
                <Type size={16} aria-hidden="true" />
                <span className={styles.sectionTitle}>{text.fontSize.title}</span>
              </div>
              <div className={styles.buttonGroup} role="group" aria-label={text.fontSize.groupAriaLabel}>
                {fontSizeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleFontSizeChange(option.value)}
                    className={`${styles.optionButton} ${fontSize === option.value ? styles.active : ''}`}
                    aria-pressed={fontSize === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filtros de Daltonismo e Contraste */}
            <div className={styles.section}>
              <div className={styles.titleArea}>
                <Eye size={16} aria-hidden="true" />
                <span className={styles.sectionTitle}>{text.colorFilter.title}</span>
              </div>
              <div className={styles.filterGrid} role="group" aria-label={text.colorFilter.groupAriaLabel}>
                {colorFilterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleColorFilterChange(option.value)}
                    className={`${styles.optionButton} ${colorFilter === option.value ? styles.active : ''}`}
                    aria-pressed={colorFilter === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Auxilio Auditivo / VLibras */}
            <div className={styles.section}>
              <div className={styles.titleArea}>
                <Ear size={16} aria-hidden="true" />
                <span className={styles.sectionTitle}>{text.vlibras.sectionTitle}</span>
              </div>
              <div className={styles.toggleRow}>
                <div className={styles.toggleLabelGroup}>
                  <span className={styles.toggleMainLabel}>{text.vlibras.label}</span>
                  <span className={styles.toggleSubLabel}>
                    {text.vlibras.description}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleVlibras}
                  className={`${styles.toggleButton} ${vlibrasActive ? styles.activeToggle : ''}`}
                  aria-pressed={vlibrasActive}
                  aria-label={vlibrasActive ? text.vlibras.disableAriaLabel : text.vlibras.enableAriaLabel}
                >
                  {vlibrasActive ? text.vlibras.on : text.vlibras.off}
                </button>
              </div>
            </div>

            {/* Rodapé e Botao de Redefinir */}
            <div className={styles.footer}>
              <button
                type="button"
                onClick={handleReset}
                className={styles.resetButton}
                aria-label={text.reset.ariaLabel}
              >
                <RotateCcw size={14} style={{ display: 'inline', marginRight: '4px' }} aria-hidden="true" />
                {text.reset.label}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
