'use client';

import React, { createContext, useContext, useId, useMemo, useState } from 'react';
import { ChevronDown, Code2, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { THEME_ATTRIBUTE } from '@/modules/theme';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/componentLibrary.json';
import { toJson } from '../serialize';
import type { ControlDoc, ExampleDoc, ExampleValues } from '../types';
import { CodeBlock, ExampleBoundary, type CodeTab } from './parts';
import styles from './library.module.scss';

// Tema escolhido na barra da biblioteca; null segue o tema atual do site.
export const PreviewThemeContext = createContext<string | null>(null);

export function themeAttributes(themeId: string | null): Record<string, string> {
  return themeId ? { [THEME_ATTRIBUTE]: themeId } : {};
}

function Control({ control, value, onChange }: { control: ControlDoc; value: unknown; onChange: (next: unknown) => void }) {
  const id = useId();
  if (control.kind === 'boolean') {
    return (
      <label className={styles.switchRow} htmlFor={id}>
        <input id={id} type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
        <span>{control.label}</span>
      </label>
    );
  }
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{control.label}</label>
      {control.kind === 'select' ? (
        <select
          id={id}
          value={String(value ?? '')}
          onChange={(event) => {
            const option = control.options.find((item) => String(item) === event.target.value);
            onChange(option ?? event.target.value);
          }}
        >
          {control.options.map((option) => (
            <option key={String(option)} value={String(option)}>
              {option === '' ? text.example.none : String(option)}
            </option>
          ))}
        </select>
      ) : null}
      {control.kind === 'text' && control.multiline ? (
        <textarea id={id} rows={3} value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} />
      ) : null}
      {control.kind === 'text' && !control.multiline ? (
        <input id={id} type="text" value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} />
      ) : null}
      {control.kind === 'number' ? (
        <input
          id={id}
          type="number"
          min={control.min}
          max={control.max}
          value={Number(value ?? 0)}
          onChange={(event) => {
            const parsed = Number(event.target.value);
            const bounded = Math.min(control.max ?? Infinity, Math.max(control.min ?? -Infinity, parsed));
            onChange(Number.isNaN(bounded) ? control.min ?? 0 : bounded);
          }}
        />
      ) : null}
    </div>
  );
}

export function ExampleCard({ example, preferJson }: { example: ExampleDoc; preferJson: boolean }) {
  const theme = useContext(PreviewThemeContext);
  const [values, setValues] = useState<ExampleValues>(example.values ?? {});
  const [codeOpen, setCodeOpen] = useState(true);
  const codeId = useId();

  const tabs = useMemo(() => {
    const list: CodeTab[] = [];
    if (example.jsx) list.push({ id: 'jsx', label: 'JSX', code: example.jsx(values) });
    if (example.json) list.push({ id: 'json', label: 'JSON', code: toJson(example.json(values)) });
    return list;
  }, [example, values]);

  const hasControls = Boolean(example.controls && example.controls.length > 0);

  return (
    <article className={styles.example}>
      <header className={styles.exampleHeader}>
        <div>
          <h3 className={styles.exampleTitle}>{example.title}</h3>
          {example.description ? <p className={styles.exampleDescription}>{example.description}</p> : null}
        </div>
      </header>

      <div className={hasControls ? styles.playground : undefined}>
        <div
          className={`${styles.stage} ${example.wide ? styles.stageWide : ''}`}
          {...themeAttributes(theme)}
          aria-label={fillTemplate(text.example.previewAriaLabel, { titulo: example.title })}
          role="region"
        >
          <ExampleBoundary resetKey={JSON.stringify(values)}>{example.render(values)}</ExampleBoundary>
        </div>

        {hasControls ? (
          <aside className={styles.controls} aria-label={text.example.controls}>
            <div className={styles.controlsHeader}>
              <span className={styles.controlsTitle}>
                <SlidersHorizontal size={14} aria-hidden="true" />
                {text.example.controls}
              </span>
              <button type="button" className={styles.ghostButton} onClick={() => setValues(example.values ?? {})}>
                <RotateCcw size={13} aria-hidden="true" />
                <span>{text.example.reset}</span>
              </button>
            </div>
            {example.controls!.map((control) => (
              <Control
                key={control.name}
                control={control}
                value={values[control.name]}
                onChange={(next) => setValues((current) => ({ ...current, [control.name]: next }))}
              />
            ))}
          </aside>
        ) : null}
      </div>

      {tabs.length > 0 ? (
        <div className={styles.codeArea}>
          <button
            type="button"
            className={styles.codeToggle}
            aria-expanded={codeOpen}
            aria-controls={codeId}
            onClick={() => setCodeOpen((open) => !open)}
          >
            <Code2 size={14} aria-hidden="true" />
            <span>{codeOpen ? text.example.hideCode : text.example.showCode}</span>
            <ChevronDown size={14} aria-hidden="true" className={codeOpen ? styles.chevronOpen : undefined} />
          </button>
          <div id={codeId} hidden={!codeOpen}>
            <CodeBlock tabs={tabs} initial={preferJson ? 'json' : 'jsx'} />
          </div>
        </div>
      ) : null}
    </article>
  );
}
