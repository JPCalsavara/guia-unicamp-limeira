'use client';

import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/componentLibrary.json';
import type { PropDoc } from '../types';
import styles from './library.module.scss';

export interface CodeTab {
  id: 'jsx' | 'json';
  label: string;
  code: string;
}

// Codigo do exemplo em abas, com botao de copia da aba ativa.
export function CodeBlock({ tabs, initial }: { tabs: CodeTab[]; initial?: CodeTab['id'] }) {
  const [active, setActive] = useState<CodeTab['id']>(initial && tabs.some((tab) => tab.id === initial) ? initial : tabs[0].id);
  const { copied, copy } = useClipboardCopy();
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <div className={styles.codeTabs} role="tablist" aria-label={text.example.codeTabsAriaLabel}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === current.id}
              className={`${styles.codeTab} ${tab.id === current.id ? styles.codeTabActive : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.copyButton}
          onClick={() => copy(current.code)}
          aria-label={fillTemplate(text.example.copyAriaLabel, { aba: current.label })}
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? text.example.copied : text.example.copy}</span>
        </button>
      </div>
      <pre className={styles.codePre} role="tabpanel">
        <code>{current.code}</code>
      </pre>
    </div>
  );
}

export function PropsTable({ props }: { props: PropDoc[] }) {
  if (props.length === 0) {
    return <p className={styles.muted}>{text.doc.noProps}</p>;
  }
  return (
    <div className={styles.tableWrap}>
      <table className={styles.propsTable}>
        <thead>
          <tr>
            <th scope="col">{text.doc.columns.name}</th>
            <th scope="col">{text.doc.columns.type}</th>
            <th scope="col">{text.doc.columns.default}</th>
            <th scope="col">{text.doc.columns.description}</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name}>
              <th scope="row">
                <code className={styles.propName}>{prop.name}</code>
                {prop.required ? <span className={styles.requiredBadge}>{text.doc.required}</span> : null}
              </th>
              <td>
                <code className={styles.propType}>{prop.type}</code>
              </td>
              <td>{prop.default ? <code className={styles.propType}>{prop.default}</code> : <span className={styles.muted} aria-hidden="true">·</span>}</td>
              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface BoundaryState {
  error: Error | null;
}

// Isola cada exemplo: um componente que falha nao derruba a biblioteca.
// resetKey muda quando os controles mudam, o que permite tentar de novo.
export class ExampleBoundary extends React.Component<{ resetKey: string; children: React.ReactNode }, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidUpdate(previous: { resetKey: string }) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className={styles.exampleError} role="alert">
        <strong>{text.example.errorTitle}</strong>
        <code>{this.state.error.message}</code>
        <button type="button" className={styles.ghostButton} onClick={() => this.setState({ error: null })}>
          <RotateCcw size={14} aria-hidden="true" />
          <span>{text.example.errorRetry}</span>
        </button>
      </div>
    );
  }
}
