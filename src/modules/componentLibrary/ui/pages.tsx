'use client';

import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, FileCode2, Puzzle, Route } from 'lucide-react';
import { iconRegistry, type IconKey } from '@/content/icons';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/componentLibrary.json';
import { THEMABLE_TOKENS } from '@/modules/theme';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import { CATEGORIES, COMPONENT_DOCS } from '../catalog';
import type { ComponentDoc } from '../types';
import { ExampleCard, PreviewThemeContext, themeAttributes } from './ExampleCard';
import { PropsTable } from './parts';
import styles from './library.module.scss';

export const docHref = (id: string) => `#/${id}`;

// Pagina de um componente --------------------------------------------------

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const index = COMPONENT_DOCS.findIndex((item) => item.id === doc.id);
  const previous = COMPONENT_DOCS[index - 1];
  const next = COMPONENT_DOCS[index + 1];
  const category = CATEGORIES.find((item) => item.id === doc.category);
  const preferJson = doc.category === 'blocos';

  return (
    <article className={styles.docPage} aria-labelledby={`doc-${doc.id}`}>
      <header className={styles.docHeader}>
        <span className={styles.docCategory}>{category?.title}</span>
        <h2 id={`doc-${doc.id}`} className={styles.docTitle}>
          {doc.name}
        </h2>
        <p className={styles.docSummary}>{doc.summary}</p>
        <dl className={styles.metaList}>
          <div className={styles.metaItem}>
            <dt>
              <FileCode2 size={14} aria-hidden="true" />
              {text.doc.sources}
            </dt>
            {doc.sources.map((source) => (
              <dd key={source}>
                <code>{source}</code>
              </dd>
            ))}
          </div>
          {doc.blockType ? (
            <div className={styles.metaItem}>
              <dt>
                <Puzzle size={14} aria-hidden="true" />
                {text.doc.blockType}
              </dt>
              <dd>
                <code>{doc.blockType}</code>
              </dd>
            </div>
          ) : null}
          {doc.usedIn && doc.usedIn.length > 0 ? (
            <div className={styles.metaItem}>
              <dt>
                <Route size={14} aria-hidden="true" />
                {text.doc.usedIn}
              </dt>
              {doc.usedIn.map((route) => (
                <dd key={route}>
                  {route.startsWith('/') && !route.includes('[') ? <Link href={route}>{route}</Link> : <span>{route}</span>}
                </dd>
              ))}
            </div>
          ) : null}
        </dl>
      </header>

      <section className={styles.docSection} aria-labelledby={`uso-${doc.id}`}>
        <h3 id={`uso-${doc.id}`} className={styles.sectionTitle}>
          {text.doc.whenToUse}
        </h3>
        <ul className={styles.bullets}>
          {doc.whenToUse.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.docSection} aria-labelledby={`exemplos-${doc.id}`}>
        <h3 id={`exemplos-${doc.id}`} className={styles.sectionTitle}>
          {text.doc.examples}
        </h3>
        <div className={styles.examples}>
          {doc.examples.map((example) => (
            <ExampleCard key={`${doc.id}-${example.title}`} example={example} preferJson={preferJson} />
          ))}
        </div>
      </section>

      <section className={styles.docSection} aria-labelledby={`props-${doc.id}`}>
        <h3 id={`props-${doc.id}`} className={styles.sectionTitle}>
          {text.doc.props}
        </h3>
        <PropsTable props={doc.props} />
      </section>

      {doc.accessibility && doc.accessibility.length > 0 ? (
        <section className={styles.docSection} aria-labelledby={`a11y-${doc.id}`}>
          <h3 id={`a11y-${doc.id}`} className={styles.sectionTitle}>
            {text.doc.accessibility}
          </h3>
          <ul className={styles.bullets}>
            {doc.accessibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {doc.notes && doc.notes.length > 0 ? (
        <section className={styles.docSection} aria-labelledby={`notas-${doc.id}`}>
          <h3 id={`notas-${doc.id}`} className={styles.sectionTitle}>
            {text.doc.notes}
          </h3>
          <ul className={styles.bullets}>
            {doc.notes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className={styles.pager} aria-label={`${text.doc.previous} e ${text.doc.next}`}>
        {previous ? (
          <a href={docHref(previous.id)} className={styles.pagerLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>
              <small>{text.doc.previous}</small>
              {previous.name}
            </span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={docHref(next.id)} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span>
              <small>{text.doc.next}</small>
              {next.name}
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        ) : null}
      </nav>
    </article>
  );
}

// Visao geral ----------------------------------------------------------------

export function Overview() {
  const blockTypes = new Set(COMPONENT_DOCS.flatMap((doc) => (doc.blockType ? [doc.blockType] : [])));
  const stats = [
    { value: COMPONENT_DOCS.length, label: text.overview.statsComponents },
    { value: CATEGORIES.length, label: text.overview.statsCategories },
    { value: blockTypes.size, label: text.overview.statsBlocks },
    { value: Object.keys(iconRegistry).length, label: text.overview.statsIcons },
  ];

  return (
    <div className={styles.docPage}>
      <ul className={styles.stats}>
        {stats.map((stat) => (
          <li key={stat.label} className={styles.stat}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>

      <section className={styles.docSection} aria-labelledby="como-usar">
        <h2 id="como-usar" className={styles.sectionTitle}>
          {text.overview.howTitle}
        </h2>
        <div className={styles.howGrid}>
          {text.overview.how.map((item) => (
            <div key={item.title} className={styles.howCard}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.docSection} aria-labelledby="categorias">
        <h2 id="categorias" className={styles.sectionTitle}>
          {text.overview.categoriesTitle}
        </h2>
        <div className={styles.categoryGrid}>
          {CATEGORIES.map((category) => {
            const docs = COMPONENT_DOCS.filter((doc) => doc.category === category.id);
            return (
              <section key={category.id} className={styles.categoryCard} aria-labelledby={`categoria-${category.id}`}>
                <h3 id={`categoria-${category.id}`}>
                  {category.title}
                  <span className={styles.countBadge}>{docs.length}</span>
                </h3>
                <p>{category.description}</p>
                <ul className={styles.chipList}>
                  {docs.map((doc) => (
                    <li key={doc.id}>
                      <a href={docHref(doc.id)} className={styles.chip}>
                        {doc.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// Tokens ---------------------------------------------------------------------

type TokenGroup = keyof typeof text.tokens.groups;

const GROUP_ORDER: TokenGroup[] = ['color', 'palette', 'font', 'fontSize', 'fontWeight', 'space', 'radius', 'shadow', 'motion', 'component'];

function groupOf(name: string): TokenGroup {
  if (name.startsWith('--palette-')) return 'palette';
  if (name.startsWith('--color-')) return 'color';
  if (name.startsWith('--font-size-')) return 'fontSize';
  if (name.startsWith('--font-weight-')) return 'fontWeight';
  if (name.startsWith('--font-')) return 'font';
  if (name.startsWith('--space-')) return 'space';
  if (name.startsWith('--radius-')) return 'radius';
  if (name.startsWith('--shadow-')) return 'shadow';
  if (name.startsWith('--motion-')) return 'motion';
  return 'component';
}

// Tokens declarados em :root nas folhas de estilo carregadas.
function collectRootTokens(): string[] {
  const names = new Set<string>();
  Array.from(document.styleSheets).forEach((sheet) => {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      return;
    }
    Array.from(rules).forEach((rule) => {
      if (rule instanceof CSSStyleRule && rule.selectorText === ':root') {
        for (let i = 0; i < rule.style.length; i += 1) {
          const property = rule.style[i];
          if (property.startsWith('--')) names.add(property);
        }
      }
    });
  });
  return Array.from(names);
}

function TokenSample({ name, group }: { name: string; group: TokenGroup }) {
  const value = `var(${name})`;
  switch (group) {
    case 'color':
    case 'palette':
      return <span className={styles.swatch} style={{ background: value }} />;
    case 'fontSize':
      return <span style={{ fontSize: value }}>{text.tokens.sample}</span>;
    case 'fontWeight':
      return <span style={{ fontWeight: value }}>{text.tokens.sample}</span>;
    case 'font':
      return <span style={{ fontFamily: value }}>{text.tokens.sample}</span>;
    case 'space':
      return <span className={styles.spaceBar} style={{ width: value }} />;
    case 'radius':
      return <span className={styles.radiusBox} style={{ borderRadius: value }} />;
    case 'shadow':
      return <span className={styles.shadowBox} style={{ boxShadow: value }} />;
    default:
      return null;
  }
}

function TokenRow({ name, value, group }: { name: string; value: string; group: TokenGroup }) {
  const { copied, copy } = useClipboardCopy();
  const themable = Object.prototype.hasOwnProperty.call(THEMABLE_TOKENS, name);
  return (
    <li className={styles.tokenRow}>
      <div className={styles.tokenSample}>
        <TokenSample name={name} group={group} />
      </div>
      <button
        type="button"
        className={styles.tokenName}
        onClick={() => copy(`var(${name})`)}
        aria-label={fillTemplate(text.tokens.copyAriaLabel, { token: name })}
      >
        <code>{name}</code>
        {copied ? <Check size={13} aria-hidden="true" /> : null}
      </button>
      <code className={styles.tokenValue}>{value}</code>
      {themable ? <span className={styles.themableBadge}>{text.tokens.themable}</span> : null}
    </li>
  );
}

export function TokensPage() {
  const theme = useContext(PreviewThemeContext);
  const probeRef = useRef<HTMLDivElement>(null);
  const [tokens, setTokens] = useState<{ name: string; value: string }[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (!probeRef.current) return;
    const computed = getComputedStyle(probeRef.current);
    setTokens(collectRootTokens().map((name) => ({ name, value: computed.getPropertyValue(name).trim() })));
  }, [theme]);

  const groups = useMemo(() => {
    const term = filter.trim().toLowerCase();
    const visible = tokens.filter((token) => !term || token.name.includes(term));
    return GROUP_ORDER.map((group) => ({ group, items: visible.filter((token) => groupOf(token.name) === group) })).filter(
      (entry) => entry.items.length > 0
    );
  }, [tokens, filter]);

  return (
    <div ref={probeRef} className={`${styles.docPage} ${styles.themedSurface}`} {...themeAttributes(theme)}>
      <header className={styles.docHeader}>
        <h2 className={styles.docTitle}>{text.tokens.title}</h2>
        <p className={styles.docSummary}>{text.tokens.description}</p>
      </header>
      <div className={styles.field}>
        <label htmlFor="filtro-tokens">{text.tokens.filterLabel}</label>
        <input
          id="filtro-tokens"
          type="search"
          value={filter}
          placeholder={text.tokens.filterPlaceholder}
          onChange={(event) => setFilter(event.target.value)}
        />
      </div>
      {groups.map(({ group, items }) => (
        <section key={group} className={styles.docSection} aria-labelledby={`tokens-${group}`}>
          <h3 id={`tokens-${group}`} className={styles.sectionTitle}>
            {text.tokens.groups[group]}
            <span className={styles.countBadge}>{items.length}</span>
          </h3>
          <ul className={`${styles.tokenList} ${group === 'color' || group === 'palette' ? styles.tokenGrid : ''}`}>
            {items.map((token) => (
              <TokenRow key={token.name} name={token.name} value={token.value} group={group} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

// Icones ---------------------------------------------------------------------

function IconTile({ iconKey }: { iconKey: IconKey }) {
  const { copied, copy } = useClipboardCopy();
  const Icon = iconRegistry[iconKey];
  return (
    <li>
      <button
        type="button"
        className={`${styles.iconTile} ${copied ? styles.iconTileCopied : ''}`}
        onClick={() => copy(iconKey)}
        aria-label={fillTemplate(text.icons.copyAriaLabel, { chave: iconKey })}
      >
        {copied ? <Check size={22} aria-hidden="true" /> : <Icon size={22} aria-hidden="true" />}
        <code>{copied ? text.icons.copied : iconKey}</code>
      </button>
    </li>
  );
}

export function IconsPage() {
  const [filter, setFilter] = useState('');
  const keys = (Object.keys(iconRegistry) as IconKey[]).filter((key) => key.includes(filter.trim().toLowerCase()));
  return (
    <div className={styles.docPage}>
      <header className={styles.docHeader}>
        <h2 className={styles.docTitle}>{text.icons.title}</h2>
        <p className={styles.docSummary}>{text.icons.description}</p>
      </header>
      <div className={styles.field}>
        <label htmlFor="filtro-icones">{text.icons.filterLabel}</label>
        <input
          id="filtro-icones"
          type="search"
          value={filter}
          placeholder={text.icons.filterPlaceholder}
          onChange={(event) => setFilter(event.target.value)}
        />
      </div>
      {keys.length > 0 ? (
        <ul className={styles.iconGrid}>
          {keys.map((key) => (
            <IconTile key={key} iconKey={key} />
          ))}
        </ul>
      ) : (
        <p className={styles.muted}>{text.icons.empty}</p>
      )}
    </div>
  );
}
