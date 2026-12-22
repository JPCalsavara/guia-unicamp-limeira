'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  X,
  Sparkles,
  Key,
  Loader2,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Check,
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import {
  createSearchEngine,
  getStoredApiKey,
  setStoredApiKey,
  clearStoredApiKey,
  AiSearchResult
} from '@/services/searchEngine';
import { SearchDocument } from '@/data/searchIndex';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/search.json';
import styles from './SearchModal.module.scss';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const searchEngine = createSearchEngine();

function formatCleanSummary(doc: SearchDocument): string {
  if (!doc.summary || doc.summary.includes('id=') || doc.summary.includes('style=') || doc.summary.includes('className=')) {
    return fillTemplate(text.fallbackSummary, { titulo: doc.title });
  }
  return doc.summary;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [tempKeyInput, setTempKeyInput] = useState('');
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [keySavedFeedback, setKeySavedFeedback] = useState(false);
  const [isSearchingAi, setIsSearchingAi] = useState(false);
  const [aiResult, setAiResult] = useState<AiSearchResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const localResults = searchEngine.searchLocal(query);

  useEffect(() => {
    if (isOpen) {
      const stored = getStoredApiKey();
      setApiKey(stored);
      setTempKeyInput(stored);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setAiResult(null);
      setAiError(null);
      setShowKeyConfig(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveKey = () => {
    const clean = tempKeyInput.trim();
    if (!clean) return;
    setStoredApiKey(clean);
    setApiKey(clean);
    setKeySavedFeedback(true);
    setTimeout(() => {
      setKeySavedFeedback(false);
      setShowKeyConfig(false);
    }, 1200);
  };

  const handleClearKey = () => {
    clearStoredApiKey();
    setApiKey('');
    setTempKeyInput('');
    setKeySavedFeedback(false);
  };

  const handleTriggerAiSearch = async () => {
    if (!query.trim()) return;
    if (!apiKey.trim()) {
      setShowKeyConfig(true);
      return;
    }

    setIsSearchingAi(true);
    setAiError(null);
    setAiResult(null);

    try {
      const result = await searchEngine.ask(query);
      setAiResult(result);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : text.ai.genericError;
      setAiError(errorMsg);
    } finally {
      setIsSearchingAi(false);
    }
  };

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (query.trim()) {
        handleTriggerAiSearch();
      }
    }
  };

  const handleSelectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setAiResult(null);
    setAiError(null);
    inputRef.current?.focus();
  };

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Titulo acessivel para leitores de tela */}
        <h2 id="search-modal-title" className={styles.visuallyHidden}>
          {text.title}
        </h2>

        {/* Cabecalho de busca com campo de largura total */}
        <div className={styles.searchHeader}>
          <Search size={22} className={styles.searchIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className={styles.searchInput}
            placeholder={text.input.placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setAiError(null);
            }}
            onKeyDown={handleKeyDownInput}
            aria-label={text.input.ariaLabel}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setAiResult(null);
                setAiError(null);
                inputRef.current?.focus();
              }}
              className={styles.clearButton}
              aria-label={text.clear.ariaLabel}
              title={text.clear.title}
            >
              <X size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label={text.close.ariaLabel}
            title={text.close.title}
          >
            <X size={20} />
          </button>
        </div>

        {/* Barra superior de acoes */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarHint}>
            <span>{text.toolbarHint}</span>
          </div>

          <button
            type="button"
            onClick={handleTriggerAiSearch}
            disabled={isSearchingAi || !query.trim()}
            className={styles.aiButton}
            title={text.ai.buttonTitle}
          >
            {isSearchingAi ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>{text.ai.loading}</span>
              </>
            ) : (
              <>
                <Sparkles size={14} />
                <span>{text.ai.button}</span>
                <span className={styles.aiKbd}>{text.ai.shortcut}</span>
              </>
            )}
          </button>
        </div>

        {/* Corpo principal */}
        <div className={styles.modalBody}>
          {/* Caixa de configuracao de chave caso a IA seja acionada sem chave ou pelo rodape */}
          {showKeyConfig && (
            <div className={styles.keyConfigBox}>
              <div className={styles.keyConfigHeader}>
                <div className={styles.keyConfigTitle}>
                  <ShieldCheck size={16} color="var(--color-accent)" />
                  <span>{text.key.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowKeyConfig(false)}
                  className={styles.clearButton}
                  aria-label={text.key.closeAriaLabel}
                >
                  <X size={16} />
                </button>
              </div>

              <p className={styles.keyConfigDesc}>
                {text.key.description}{' '}
                <a href={text.key.linkHref} target="_blank" rel="noopener noreferrer">
                  {text.key.linkLabel}
                </a>
                .
              </p>

              <div className={styles.keyInputRow}>
                <input
                  type="password"
                  className={styles.keyInputField}
                  placeholder={text.key.placeholder}
                  value={tempKeyInput}
                  onChange={(e) => setTempKeyInput(e.target.value)}
                  aria-label={text.key.inputAriaLabel}
                />
                <button
                  type="button"
                  onClick={handleSaveKey}
                  className={styles.saveKeyBtn}
                >
                  {keySavedFeedback ? <Check size={14} /> : text.key.save}
                </button>
                {apiKey && (
                  <button
                    type="button"
                    onClick={handleClearKey}
                    className={styles.clearKeyBtn}
                    title={text.key.removeTitle}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Erro da IA */}
          {aiError && (
            <div className={styles.aiResponseBlock} style={{ borderLeftColor: 'var(--color-danger)', borderColor: 'rgba(220, 38, 38, 0.3)' }}>
              <div className={styles.aiResponseHeader} style={{ color: 'var(--color-danger)' }}>
                <span>{text.ai.errorTitle}</span>
              </div>
              <p className={styles.aiResponseText}>{aiError}</p>
            </div>
          )}

          {/* Resposta do Gemini */}
          {aiResult && (
            <div className={styles.aiResponseBlock}>
              <div className={styles.aiResponseHeader}>
                <Sparkles size={16} />
                <span>{text.ai.answerTitle}</span>
              </div>
              <div className={styles.aiResponseText}>{aiResult.answer}</div>

              {aiResult.recommendedDocs.length > 0 && (
                <div className={styles.aiLinksSection}>
                  <span className={styles.aiLinksTitle}>{text.ai.recommendedTitle}</span>
                  <div className={styles.aiLinksGrid}>
                    {aiResult.recommendedDocs.map((doc) => (
                      <Link
                        key={doc.id}
                        href={doc.url}
                        onClick={onClose}
                        className={styles.aiLinkChip}
                      >
                        <span>{doc.title}</span>
                        <ArrowRight size={12} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Resultados da busca local enquanto o estudante digita */}
          {query.trim() && (
            <div>
              <div className={styles.resultsHeader}>
                <span className={styles.sectionTitle}>{text.results.title}</span>
                <span className={styles.resultsCount}>
                  {fillTemplate(localResults.length === 1 ? text.results.countOne : text.results.countMany, {
                    total: localResults.length,
                  })}
                </span>
              </div>

              {localResults.length > 0 ? (
                <ul className={styles.resultsList}>
                  {localResults.map((doc: SearchDocument) => (
                    <li key={doc.id}>
                      <Link
                        href={doc.url}
                        onClick={onClose}
                        className={styles.resultItem}
                      >
                        <div className={styles.resultContent}>
                          <div className={styles.resultBadgesRow}>
                            <span className={styles.pageBadge}>{doc.page}</span>
                            {doc.subtopic && doc.subtopic !== doc.title && (
                              <span className={styles.subtopicBadge}>{doc.subtopic}</span>
                            )}
                          </div>
                          <h3 className={styles.resultTitle}>{doc.title}</h3>
                          <p className={styles.resultSummary}>{formatCleanSummary(doc)}</p>
                        </div>
                        <ChevronRight size={18} className={styles.resultArrow} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                !isSearchingAi && (
                  <div className={styles.emptyState}>
                    <p>{text.results.emptyTitle}</p>
                    <p style={{ marginTop: '0.35rem', color: 'var(--color-text-muted)' }}>
                      {text.results.emptyHint}
                    </p>
                  </div>
                )
              )}
            </div>
          )}

          {/* Estado inicial quando o campo esta vazio */}
          {!query.trim() && !aiResult && (
            <div className={styles.initialStateWrapper}>
              <span className={styles.suggestionsTitle}>{text.initial.suggestionsTitle}</span>

              <div className={styles.suggestionsGrid}>
                {text.quickSuggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSelectSuggestion(item)}
                    className={styles.suggestionChip}
                  >
                    <span>{item}</span>
                  </button>
                ))}
              </div>

              <div className={styles.helpTip}>
                <p>
                  <strong>{text.initial.helpLabel}</strong> {text.initial.helpText}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Rodape limpo com atalhos e opcao discreta para chave */}
        <div className={styles.footerHint}>
          <button
            type="button"
            onClick={() => setShowKeyConfig(!showKeyConfig)}
            className={styles.keyConfigFooterBtn}
            title={text.key.footerTitle}
          >
            <Key size={13} />
            <span>{apiKey ? text.key.configured : text.key.configure}</span>
          </button>

          <div className={styles.footerShortcuts}>
            <span>{text.keyboardHint}</span>
            <span className={styles.kbd}>{text.escape}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
