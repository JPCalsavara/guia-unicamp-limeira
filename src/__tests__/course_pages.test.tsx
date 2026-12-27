import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { fillCourseTokens, getCoursePage, getCoursesIndex, hasOwnCoursePage } from '../content';
import { coursePages } from '../content/courses';
import { COURSES, getCourse } from '../data/courses';
import { CoursePageView } from '../components/layout/CoursePageView/CoursePageView';
import { CoursesIndex } from '../components/layout/CoursesIndex/CoursesIndex';
import LinksPage from '../app/links/page';
import { getHeaderNavSections } from '../data/contentCatalog';
import { PreferencesProvider } from '../modules/preferences';
import { writePreferencesCookie } from '../modules/preferences/prefsCookie';
import { generateStaticParams } from '../app/cursos/[slug]/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/cursos',
  notFound: () => {
    throw new Error('notFound');
  },
}));

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

const TOKEN = /\{(curso|sigla|unidade)\}/;

describe('Rotas /cursos/[slug]', () => {
  it('gera uma rota estatica para cada curso do catalogo', () => {
    expect(generateStaticParams()).toEqual(COURSES.map((course) => ({ slug: course.id })));
  });

  it.each(COURSES.map((course) => course.id))('%s tem pagina valida sem tokens pendentes', (id) => {
    const page = getCoursePage(id);
    expect(page.header.title.length).toBeGreaterThan(0);
    expect(JSON.stringify(page)).not.toMatch(TOKEN);
    if (!hasOwnCoursePage(id)) {
      expect(page.header.title).toBe(getCourse(id).name);
    }
  });

  it('usa o documento proprio do curso quando registrado e volta para o base na ausencia dele', () => {
    const original = coursePages.nutricao;
    delete coursePages.nutricao;
    try {
      const fallback = getCoursePage('nutricao');
      expect(hasOwnCoursePage('nutricao')).toBe(false);
      expect(fallback.header.title).toBe(getCourse('nutricao').name);

      coursePages.nutricao = {
        slug: 'nutricao',
        header: { badge: { icon: 'graduation-cap', label: '{unidade}' }, title: 'Guia de {sigla}', description: 'Texto revisado' },
        sections: [{ id: 'estagios', frame: 'card', title: 'Estágios de {curso}', blocks: [] }],
      };
      const page = getCoursePage('nutricao');
      expect(page.header.title).toBe(`Guia de ${getCourse('nutricao').shortName}`);
      expect(page.sections[0].title).toBe(`Estágios de ${getCourse('nutricao').name}`);
      expect(hasOwnCoursePage('nutricao')).toBe(true);
    } finally {
      coursePages.nutricao = original;
    }
  });

  it('troca tokens sem alterar o documento de origem', () => {
    const source = { title: '{curso}', nested: [{ text: '{sigla} na {unidade}' }] };
    const filled = fillCourseTokens(source, 'tads');
    expect(filled.title).toBe(getCourse('tads').name);
    expect(filled.nested[0].text).toBe(`${getCourse('tads').shortName} na Faculdade de Tecnologia`);
    expect(source.title).toBe('{curso}');
  });

  it('renderiza paginas proprias com grade fixa para cursos da FT e da FCA', () => {
    const ftPage = getCoursePage('eng-ambiental');
    const fcaPage = getCoursePage('nutricao');
    const riPage = getCoursePage('relacoes-internacionais');
    expect(hasOwnCoursePage('eng-ambiental')).toBe(true);
    expect(hasOwnCoursePage('nutricao')).toBe(true);
    expect(hasOwnCoursePage('relacoes-internacionais')).toBe(true);

    const { container, unmount } = render(
      <PreferencesProvider>
        <CoursePageView content={ftPage} />
      </PreferencesProvider>
    );
    expect(screen.getByRole('heading', { level: 1, name: ftPage.header.title })).toBeDefined();
    expect(container.querySelector('section#grade-curricular')).not.toBeNull();
    expect(screen.queryByRole('tablist')).toBeNull();
    unmount();

    const { container: fcaContainer } = render(
      <PreferencesProvider>
        <CoursePageView content={fcaPage} />
      </PreferencesProvider>
    );
    expect(screen.getByRole('heading', { level: 1, name: fcaPage.header.title })).toBeDefined();
    expect(fcaContainer.querySelector('section#grade-curricular')).not.toBeNull();
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(riPage.header.title).toBe('Relações Internacionais');
  });

  it('renderiza o cabecalho e todas as secoes da pagina do curso', () => {
    const page = getCoursePage('eng-producao');
    const { container } = render(
      <PreferencesProvider>
        <CoursePageView content={page} />
      </PreferencesProvider>
    );
    expect(screen.getByRole('heading', { level: 1, name: page.header.title })).toBeDefined();
    page.sections.forEach((section) => {
      expect(container.querySelector(`section#${section.id}`)).not.toBeNull();
    });
    expect(container.querySelector('a[href="/calouros"]')).not.toBeNull();
  });
});

describe('Indice /cursos', () => {
  it('lista todos os cursos por campus e destaca o curso salvo', () => {
    writePreferencesCookie({ course: 'nutricao', year: 1 });
    const { container } = render(
      <PreferencesProvider>
        <CoursesIndex />
      </PreferencesProvider>
    );
    expect(screen.getByRole('heading', { level: 1, name: getCoursesIndex().header.title })).toBeDefined();
    COURSES.forEach((course) => {
      expect(container.querySelector(`a[href="/cursos/${course.id}"]`)).not.toBeNull();
    });
    const current = container.querySelector('a[aria-current="true"]');
    expect(current?.getAttribute('href')).toBe('/cursos/nutricao');
  });

  it('expoe o acesso aos cursos dentro de Links Uteis no menu e na pagina /links', () => {
    const linksNav = getHeaderNavSections().find((section) => section.id === 'links');
    expect(linksNav?.topics.some((topic) => topic.href === '/links#categoria-cursos')).toBe(true);

    const { container } = render(
      <PreferencesProvider>
        <LinksPage />
      </PreferencesProvider>
    );

    const cursosFilter = screen.getByRole('button', { name: 'Cursos FT e FCA' });
    fireEvent.click(cursosFilter);
    expect(cursosFilter.getAttribute('aria-pressed')).toBe('true');

    expect(container.querySelector('a[href="/cursos"]')).not.toBeNull();
    COURSES.forEach((course) => {
      expect(container.querySelector(`a[href="/cursos/${course.id}"]`)).not.toBeNull();
    });
  });
});
