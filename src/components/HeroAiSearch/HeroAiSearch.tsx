'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Key,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import { getCourse } from '@/data/courses';
import {
  clearStoredApiKey,
  createSearchEngine,
  getStoredApiKey,
  setStoredApiKey,
  type AiSearchResult,
} from '@/services/searchEngine';
import type { SearchDocument } from '@/data/searchIndex';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/heroSearch.json';
import styles from './HeroAiSearch.module.scss';

const searchEngine = createSearchEngine();

function formatCleanSummary(doc: SearchDocument): string {
  if (
    !doc.summary ||
    doc.summary.includes('id=') ||
    doc.summary.includes('style=') ||
    doc.summary.includes('className=')
  ) {
    return fillTemplate(text.fallbackSummary, { titulo: doc.title });
  }
  return doc.summary;
}

export function HeroAiSearch() {
  const { profile } = useStudentProfile();
  const [query, setQuery] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [tempKeyInput, setTempKeyInput] = useState('');
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [keySavedFeedback, setKeySavedFeedback] = useState(false);
  const [isSearchingAi, setIsSearchingAi] = useState(false);
  const [aiResult, setAiResult] = useState<AiSearchResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [panelDismissed, setPanelDismissed] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = getStoredApiKey();
    setApiKey(stored);
    setTempKeyInput(stored);
  }, []);

  const quickChips = useMemo(() => {
    const stageKey = profile.stage ?? 'calouro';
    const stageSuggestions = text.stageChips[stageKey] ?? text.stageChips.calouro;
    const courseChip = profile.course
      ? fillTemplate(text.courseChipTemplate, { sigla: getCourse(profile.course).shortName })
      : text.defaultCourseChip;
    return [courseChip, ...stageSuggestions];
  }, [profile.course, profile.stage]);

  const trimmedQuery = query.trim();
  const localResults = useMemo(
    () => (trimmedQuery ? searchEngine.searchLocal(trimmedQuery, 5) : []),
    [trimmedQuery]
  );

  const hasPanelContent =
    !panelDismissed &&
    (showKeyConfig || Boolean(aiResult) || Boolean(aiError) || isSearchingAi || trimmedQuery.length > 0);

  const handleSaveKey = () => {
    const clean = tempKeyInput.trim();
    if (!clean) return;
    setStoredApiKey(clean);
    setApiKey(clean);
    setKeySavedFeedback(true);
    setTimeout(() => {
      setKeySavedFeedback(false);
      setShowKeyConfig(false);
    }, 900);
  };

  const handleClearKey = () => {
    clearStoredApiKey();
    setApiKey('');
    setTempKeyInput('');
    setKeySavedFeedback(false);
  };

  const handleAskAi = async (overrideQuery?: string) => {
    const targetQuery = (overrideQuery ?? query).trim();
    if (!targetQuery) return;
    setPanelDismissed(false);

    const activeKey = apiKey.trim() || getStoredApiKey().trim();
    if (!activeKey) {
      setShowKeyConfig(true);
      return;
    }

    setShowKeyConfig(false);
    setIsSearchingAi(true);
    setAiError(null);
    setAiResult(null);

    try {
      const result = await searchEngine.ask(targetQuery);
      setAiResult(result);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : text.aiGenericError;
      setAiError(errorMsg);
    } finally {
      setIsSearchingAi(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleAskAi();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setPanelDismissed(true);
      setShowKeyConfig(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setAiResult(null);
    setAiError(null);
    setPanelDismissed(false);
    inputRef.current?.focus();
  };

  const handleChipClick = (chip: string) => {
    setQuery(chip);
    setAiResult(null);
    setAiError(null);
    setShowKeyConfig(false);
    setPanelDismissed(false);
    inputRef.current?.focus();
  };

  const countLabel =
    localResults.length === 1
      ? fillTemplate(text.localResultsCountOne, { total: localResults.length })
      : fillTemplate(text.localResultsCountMany, { total: localResults.length });

  return (
    <div className={styles.wrapper} role="search" aria-label={text.ariaLabel}>
      <form className={styles.promptBox} onSubmit={handleFormSubmit}>
        <div className={styles.inputRow}>
          <Search size={20} className={styles.leadingIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder={text.inputPlaceholder}
            aria-label={text.inputAriaLabel}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setAiError(null);
              setPanelDismissed(false);
            }}
            onFocus={() => setPanelDismissed(false)}
            onKeyDown={handleInputKeyDown}
          />
          {query && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={handleClear}
              aria-label={text.clearAriaLabel}
              title={text.clearAriaLabel}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className={styles.actionRow}>
          <button
            type="button"
            className={`${styles.keyBtn} ${apiKey ? styles.keyBtnActive : ''}`}
            onClick={() => {
              setPanelDismissed(false);
              setShowKeyConfig((prev) => !prev);
            }}
            title={text.keyButtonTitle}
            aria-expanded={showKeyConfig}
          >
            <Key size={14} aria-hidden="true" />
            <span>{apiKey ? text.keyConfiguredLabel : text.keyConfigureLabel}</span>
          </button>

          <button
            type="submit"
            className={styles.askBtn}
            disabled={isSearchingAi || !trimmedQuery}
            title={text.askAiTitle}
          >
            {isSearchingAi ? (
              <>
                <Loader2 size={15} className={styles.spinner} aria-hidden="true" />
                <span>{text.askingAiLabel}</span>
              </>
            ) : (
              <>
                <Sparkles size={15} aria-hidden="true" />
                <span>{text.askAiLabel}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Chips de perguntas rapidas adaptados ao curso e fase do estudante */}
      <div className={styles.chipsRow} role="group" aria-label={text.chipsAriaLabel}>
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            className={styles.chipBtn}
            onClick={() => handleChipClick(chip)}
          >
            <Sparkles size={12} className={styles.chipIcon} aria-hidden="true" />
            <span>{chip}</span>
          </button>
        ))}
      </div>

      {/* Painel expansivel com resposta IA, configuracao de chave ou resultados instantaneos */}
      {hasPanelContent && (
        <div className={styles.resultsPanel} aria-live="polite">
          <div className={styles.panelTopBar}>
            <span className={styles.panelMeta}>
              {trimmedQuery
                ? `${text.localResultsTitle} · ${countLabel}`
                : text.keyConfig.title}
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => {
                setPanelDismissed(true);
                setShowKeyConfig(false);
              }}
              aria-label={text.closePanelAriaLabel}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          {showKeyConfig && (
            <div className={styles.keyBox}>
              <div className={styles.keyBoxHeader}>
                <ShieldCheck size={16} aria-hidden="true" className={styles.keyShield} />
                <strong>{text.keyConfig.title}</strong>
              </div>
              <p className={styles.keyBoxDesc}>
                {text.keyConfig.description}{' '}
                <a
                  href={text.keyConfig.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {text.keyConfig.linkLabel}
                </a>
                .
              </p>
              <div className={styles.keyInputRow}>
                <input
                  type="password"
                  className={styles.keyInput}
                  placeholder={text.keyConfig.placeholder}
                  aria-label={text.keyConfig.inputAriaLabel}
                  value={tempKeyInput}
                  onChange={(e) => setTempKeyInput(e.target.value)}
                />
                <button
                  type="button"
                  className={styles.saveKeyBtn}
                  onClick={handleSaveKey}
                >
                  {keySavedFeedback ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>{text.keyConfig.savedLabel}</span>
                    </>
                  ) : (
                    <span>{text.keyConfig.saveLabel}</span>
                  )}
                </button>
                {apiKey && (
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={handleClearKey}
                    aria-label={text.keyConfig.removeAriaLabel}
                    title={text.keyConfig.removeAriaLabel}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {aiError && (
            <div className={styles.errorBox} role="alert">
              <strong>{text.aiErrorTitle}</strong>
              <p>{aiError}</p>
            </div>
          )}

          {aiResult && (
            <div className={styles.aiAnswerBox}>
              <div className={styles.aiAnswerHeader}>
                <Sparkles size={15} aria-hidden="true" />
                <strong>{text.aiAnswerTitle}</strong>
              </div>
              <p className={styles.aiAnswerText}>{aiResult.answer}</p>
              {aiResult.recommendedDocs.length > 0 && (
                <div className={styles.aiSources}>
                  <span className={styles.aiSourcesTitle}>{text.aiRecommendedTitle}</span>
                  <div className={styles.aiSourcesList}>
                    {aiResult.recommendedDocs.map((doc) => (
                      <Link key={doc.id} href={doc.url} className={styles.aiSourceLink}>
                        <span>{doc.title}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {trimmedQuery && localResults.length > 0 && (
            <ul className={styles.resultsList}>
              {localResults.map((doc) => (
                <li key={doc.id}>
                  <Link href={doc.url} className={styles.resultItem}>
                    <div className={styles.resultInfo}>
                      <div className={styles.resultHeading}>
                        <span className={styles.resultPageTag}>{doc.page}</span>
                        <span className={styles.resultTitle}>{doc.title}</span>
                      </div>
                      <p className={styles.resultSummary}>{formatCleanSummary(doc)}</p>
                    </div>
                    <ArrowRight size={16} className={styles.resultArrow} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {trimmedQuery && localResults.length === 0 && !aiResult && !isSearchingAi && (
            <div className={styles.emptyBox}>
              <p className={styles.emptyTitle}>{text.emptyTitle}</p>
              <p className={styles.emptyHint}>{text.emptyHint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
