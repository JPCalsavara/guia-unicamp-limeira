'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Menu, Palette, Search, Shapes, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader/PageHeader';
import text from '@/content/ui/componentLibrary.json';
import { THEMES } from '@/modules/theme';
import { CATEGORIES, COMPONENT_DOCS, getComponentDoc } from '../catalog';
import { PreviewThemeContext } from './ExampleCard';
import { ComponentPage, IconsPage, Overview, TokensPage, docHref } from './pages';
import styles from './library.module.scss';

const OVERVIEW = '';
const TOKENS = 'tokens';
const ICONS = 'icones';

// Rotas da biblioteca no hash, como #/callout. O prefixo evita conflito com
// ancoras dos proprios exemplos, que ficam sem efeito na navegacao.
function readRoute(): string {
  if (typeof window === 'undefined') return OVERVIEW;
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return OVERVIEW;
  const id = decodeURIComponent(hash.slice(2));
  if (id === TOKENS || id === ICONS || getComponentDoc(id)) return id;
  return OVERVIEW;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function ComponentLibrary() {
  const [route, setRoute] = useState(OVERVIEW);
  const [query, setQuery] = useState('');
  const [themeId, setThemeId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  const syncRoute = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.hash && !window.location.hash.startsWith('#/')) {
      // Ancora de um exemplo: mantem a pagina atual
      return;
    }
    setRoute(readRoute());
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    setRoute(readRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, [syncRoute]);

  useEffect(() => {
    // Ao trocar de pagina, volta ao topo da area principal
    const top = mainRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 96 });
  }, [route]);

  const filtered = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return COMPONENT_DOCS;
    return COMPONENT_DOCS.filter((doc) => normalize(`${doc.name} ${doc.summary} ${doc.blockType ?? ''}`).includes(term));
  }, [query]);

  const doc = route && route !== TOKENS && route !== ICONS ? getComponentDoc(route) : undefined;

  const navLink = (id: string, label: string, icon?: React.ReactNode) => (
    <a href={id ? docHref(id) : '#/'} className={`${styles.navLink} ${route === id ? styles.navLinkActive : ''}`} aria-current={route === id ? 'page' : undefined}>
      {icon}
      <span>{label}</span>
    </a>
  );

  return (
    <PreviewThemeContext.Provider value={themeId}>
      <div className={styles.container}>
        <PageHeader content={{ badge: { icon: 'layers', label: text.header.badge }, title: text.header.title, description: text.header.description }} />

        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="biblioteca-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>{menuOpen ? text.nav.mobileClose : text.nav.mobileToggle}</span>
          </button>
          <div className={styles.themePicker}>
            <label htmlFor="tema-preview">
              <Palette size={14} aria-hidden="true" />
              {text.toolbar.themeLabel}
            </label>
            <select id="tema-preview" value={themeId ?? ''} onChange={(event) => setThemeId(event.target.value || null)}>
              <option value="">{text.toolbar.themeCurrent}</option>
              {THEMES.map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.layout}>
          <aside className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}>
            <nav id="biblioteca-nav" aria-label={text.nav.ariaLabel} className={styles.nav}>
              <div className={styles.searchBox}>
                <Search size={15} aria-hidden="true" />
                <label htmlFor="busca-componentes" className={styles.visuallyHidden}>
                  {text.nav.searchLabel}
                </label>
                <input
                  id="busca-componentes"
                  type="search"
                  value={query}
                  placeholder={text.nav.searchPlaceholder}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>

              {!query ? (
                <div className={styles.navGroup}>
                  <span className={styles.navGroupTitle}>{text.nav.start}</span>
                  {navLink(OVERVIEW, text.nav.overview, <BookOpen size={14} aria-hidden="true" />)}
                  {navLink(TOKENS, text.nav.tokens, <Palette size={14} aria-hidden="true" />)}
                  {navLink(ICONS, text.nav.icons, <Shapes size={14} aria-hidden="true" />)}
                </div>
              ) : null}

              {CATEGORIES.map((category) => {
                const docs = filtered.filter((item) => item.category === category.id);
                if (docs.length === 0) return null;
                return (
                  <div key={category.id} className={styles.navGroup}>
                    <span className={styles.navGroupTitle}>{category.title}</span>
                    {docs.map((item) => (
                      <React.Fragment key={item.id}>{navLink(item.id, item.name)}</React.Fragment>
                    ))}
                  </div>
                );
              })}

              {filtered.length === 0 ? <p className={styles.muted}>{text.nav.empty}</p> : null}
            </nav>
          </aside>

          <div ref={mainRef} className={styles.main}>
            {doc ? <ComponentPage key={doc.id} doc={doc} /> : null}
            {route === TOKENS ? <TokensPage /> : null}
            {route === ICONS ? <IconsPage /> : null}
            {route === OVERVIEW ? <Overview /> : null}
          </div>
        </div>
      </div>
    </PreviewThemeContext.Provider>
  );
}
