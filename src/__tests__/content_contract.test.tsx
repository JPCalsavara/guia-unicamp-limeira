import React from 'react';
import fs from 'fs';
import path from 'path';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { getGuidePage, getHomePage, guidePageSlugs, validateGuidePage } from '../content';
import { StudentProfileProvider } from '../contexts/StudentProfileContext';
import HomePage from '../app/page';
import EstudosIaPage from '../app/estudos-ia/page';
import CampusPage from '../app/campus/page';
import CalourosPage from '../app/calouros/page';
import AcademicoPage from '../app/academico/page';
import CarreiraPage from '../app/carreira/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/estudos-ia',
}));

// O jsdom nao implementa IntersectionObserver, usado pela telemetria de topicos
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

const CONTENT_DIR = path.resolve(process.cwd(), 'src/content');
const NON_TEXT_KEYS = new Set(['href', 'icon', 'type', 'name', 'id', 'slug', 'frame', 'src', 'tone', 'kind']);

function listJsonFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listJsonFiles(full);
    return entry.name.endsWith('.json') ? [full] : [];
  });
}

function collectTexts(value: unknown, key = '', found: string[] = []): string[] {
  if (typeof value === 'string') {
    // Chaves iniciadas por -- sao tokens de tema, valores CSS e nao texto exibido
    if (!NON_TEXT_KEYS.has(key) && !key.startsWith('--')) found.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectTexts(item, key, found));
  } else if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([childKey, child]) =>
      collectTexts(child, childKey, found)
    );
  }
  return found;
}

describe('Contrato de conteudo em JSON', () => {
  const files = listJsonFiles(CONTENT_DIR);

  it('existe ao menos um documento de conteudo', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it('todo texto de conteudo respeita a ADR 0001', () => {
    const offenders: string[] = [];
    files.forEach((file) => {
      const texts = collectTexts(JSON.parse(fs.readFileSync(file, 'utf8')));
      texts.forEach((text) => {
        if (/[—–]|[()]|[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(text)) {
          offenders.push(`${path.relative(CONTENT_DIR, file)}: ${text}`);
        }
      });
    });
    expect(offenders).toEqual([]);
  });

  it('todas as paginas registradas passam na validacao do contrato', () => {
    guidePageSlugs.forEach((slug) => {
      const page = getGuidePage(slug);
      expect(page.slug).toBe(slug);
      expect(page.sections.length).toBeGreaterThan(0);
    });
  });

  it('rejeita bloco desconhecido e icone desconhecido', () => {
    const base = { slug: 'teste', header: { badge: { icon: 'cpu', label: 'x' }, title: 't', description: 'd' }, sidebarTitle: 's' };
    expect(() =>
      validateGuidePage({ ...base, sections: [{ id: 'a', frame: 'none', blocks: [{ type: 'inexistente' }] }] })
    ).toThrow(/Bloco desconhecido/);
    expect(() =>
      validateGuidePage({ ...base, sections: [{ id: 'a', frame: 'card', icon: 'nao-existe', blocks: [] }] })
    ).toThrow(/Icone desconhecido/);
  });
});

const renderedPages = [
  { slug: 'estudos-ia', Page: EstudosIaPage },
  { slug: 'campus', Page: CampusPage },
  { slug: 'calouros', Page: CalourosPage },
  { slug: 'academico', Page: AcademicoPage },
  { slug: 'carreira', Page: CarreiraPage },
] as const;

describe.each(renderedPages)('Pagina $slug renderizada a partir do conteudo', ({ slug, Page }) => {
  it('exibe o cabecalho e todas as secoes do documento JSON', () => {
    const content = getGuidePage(slug);
    const { container } = render(<Page />);

    expect(screen.getByRole('heading', { level: 1, name: content.header.title })).toBeDefined();
    content.sections.forEach((section) => {
      expect(container.querySelector(`section#${section.id}`)).not.toBeNull();
      if (section.title) {
        expect(screen.getByRole('heading', { level: 2, name: section.title })).toBeDefined();
      }
    });
  });
});

describe('Pagina inicial renderizada a partir do conteudo', () => {
  it('exibe hero, pilares, trilha padrao e acessos rapidos do documento JSON', () => {
    const content = getHomePage();
    const { container } = render(
      <StudentProfileProvider>
        <HomePage />
      </StudentProfileProvider>
    );

    expect(screen.getByRole('heading', { level: 1, name: content.hero.title })).toBeDefined();
    expect(screen.getByRole('heading', { level: 2, name: content.guide.title })).toBeDefined();
    content.pillars.items.forEach((pillar) => {
      expect(screen.getByRole('heading', { level: 3, name: pillar.title })).toBeDefined();
    });
    content.guide.stageFilter.tracks.calouro.topics.forEach((topic) => {
      expect(container.querySelector(`a[href="${topic.href}"]`)).not.toBeNull();
    });
    content.quickAccess.items.forEach((item) => {
      expect(container.querySelector(`a[href="${item.href}"]`)).not.toBeNull();
    });
  });
});
