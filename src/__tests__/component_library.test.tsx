import React from 'react';
import fs from 'fs';
import path from 'path';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PreferencesProvider } from '../modules/preferences';
import { COMPONENT_DOCS, CATEGORIES } from '../modules/componentLibrary';
import { ComponentLibrary } from '../modules/componentLibrary/ui/ComponentLibrary';
import { toJsx, toLiteral } from '../modules/componentLibrary/serialize';

vi.mock('next/navigation', () => ({
  usePathname: () => '/componentes',
  useRouter: () => ({ push: () => {}, replace: () => {}, prefetch: () => {} }),
}));

// O jsdom nao implementa IntersectionObserver, usado pela telemetria e pelo sumario
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

const ROOT = process.cwd();
const ADR_0001 = /[—–]|[()]|[\uD800-\uDBFF][\uDC00-\uDFFF]/;

function listComponentFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listComponentFiles(full);
    return entry.name.endsWith('.tsx') ? [path.relative(ROOT, full)] : [];
  });
}

describe('Biblioteca de componentes', () => {
  it('documenta todo componente de src/components', () => {
    const documented = new Set(COMPONENT_DOCS.flatMap((doc) => doc.sources));
    const missing = listComponentFiles(path.join(ROOT, 'src/components')).filter((file) => !documented.has(file));
    expect(missing).toEqual([]);
  });

  it('aponta apenas para arquivos que existem', () => {
    const broken = COMPONENT_DOCS.flatMap((doc) => doc.sources).filter((source) => !fs.existsSync(path.join(ROOT, source)));
    expect(broken).toEqual([]);
  });

  it('tem ids unicos, categoria valida e ao menos um exemplo por entrada', () => {
    const ids = COMPONENT_DOCS.map((doc) => doc.id);
    expect(new Set(ids).size).toBe(ids.length);
    const categories = new Set(CATEGORIES.map((category) => category.id));
    COMPONENT_DOCS.forEach((doc) => {
      expect(categories.has(doc.category)).toBe(true);
      expect(doc.examples.length).toBeGreaterThan(0);
    });
  });

  it('escreve a documentacao conforme a ADR 0001', () => {
    const offenders: string[] = [];
    COMPONENT_DOCS.forEach((doc) => {
      const texts = [
        doc.summary,
        ...doc.whenToUse,
        ...(doc.notes ?? []),
        ...(doc.accessibility ?? []),
        ...doc.props.map((prop) => prop.description),
        ...doc.examples.flatMap((example) => [example.title, example.description ?? '']),
        ...doc.examples.flatMap((example) => (example.controls ?? []).map((control) => control.label)),
      ];
      texts.filter((value) => ADR_0001.test(value)).forEach((value) => offenders.push(`${doc.id}: ${value}`));
    });
    CATEGORIES.forEach((category) => {
      [category.title, category.description].filter((value) => ADR_0001.test(value)).forEach((value) => offenders.push(value));
    });
    expect(offenders).toEqual([]);
  });

  it('renderiza todos os exemplos sem erro', () => {
    const errors: string[] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    COMPONENT_DOCS.forEach((doc) => {
      doc.examples.forEach((example) => {
        const values = example.values ?? {};
        try {
          const { unmount } = render(<PreferencesProvider>{example.render(values)}</PreferencesProvider>);
          example.jsx?.(values);
          example.json?.(values);
          unmount();
        } catch (error) {
          errors.push(`${doc.id} / ${example.title}: ${(error as Error).message}`);
        }
      });
    });
    spy.mockRestore();
    expect(errors).toEqual([]);
  });

  it('abre a visao geral e navega para um componente pelo hash', async () => {
    window.location.hash = '#/callout';
    render(
      <PreferencesProvider>
        <ComponentLibrary />
      </PreferencesProvider>
    );
    expect(await screen.findByRole('heading', { level: 2, name: 'Callout' })).toBeTruthy();
    window.location.hash = '';
  });
});

describe('Gerador de codigo da biblioteca', () => {
  it('gera JSX curto em uma linha e longo em varias', () => {
    expect(toJsx('Heading', { title: 'Matrícula' })).toBe('<Heading title="Matrícula" />');
    expect(toJsx('Callout', { tone: 'tip', divider: true, title: 'Dica', text: 'Texto de apoio' })).toBe(
      '<Callout\n  tone="tip"\n  divider\n  title="Dica"\n  text="Texto de apoio"\n/>'
    );
  });

  it('omite props vazias e serializa objetos', () => {
    expect(toJsx('Grid', { columns: 2, id: undefined, className: '' }, '{itens}')).toBe('<Grid columns={2}>\n  {itens}\n</Grid>');
    expect(toLiteral({ label: "D'água", href: '/x' })).toBe("{ label: 'D\\'água', href: '/x' }");
  });
});
