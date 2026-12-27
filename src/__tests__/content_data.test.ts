import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { fillTemplate } from '../content/template';
import { COURSES, COURSE_IDS } from '../data/courses';
import { quizCourseStep } from '../data/welcomeQuiz';
import { linksData } from '../data/links';
import { careerVideosData } from '../data/careerExpanded';

const CONTENT_DIR = path.resolve(process.cwd(), 'src/content');
const SRC_DIR = path.resolve(process.cwd(), 'src');

function listFiles(dir: string, ext: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full, ext);
    return entry.name.endsWith(ext) ? [full] : [];
  });
}

describe('Dados de dominio e textos de interface em JSON', () => {
  it('cada JSON de src/content/data e src/content/ui e lido pelo codigo', () => {
    const sources = [...listFiles(SRC_DIR, '.ts'), ...listFiles(SRC_DIR, '.tsx')]
      .filter((file) => !file.includes('__tests__'))
      .map((file) => fs.readFileSync(file, 'utf8'))
      .join('\n');
    const unused = ['data', 'ui'].flatMap((folder) =>
      fs
        .readdirSync(path.join(CONTENT_DIR, folder))
        .filter((file) => file.endsWith('.json'))
        .map((file) => `@/content/${folder}/${file}`)
        .filter((ref) => !sources.includes(ref))
    );
    expect(unused).toEqual([]);
  });

  it('o catalogo de cursos do conteudo segue os ids do codigo', () => {
    expect(COURSES.map((course) => course.id)).toEqual([...COURSE_IDS]);
  });

  it('itens derivados preenchem os modelos de texto', () => {
    const generated = quizCourseStep.options.filter((option) => option.value !== 'bsi' && option.value !== 'tads');
    expect(generated).toHaveLength(COURSE_IDS.length - 2);
    generated.forEach((option) => expect(option.description).not.toMatch(/\{\w+\}/));

    const ids = new Set(linksData.map((link) => link.id));
    careerVideosData.forEach((video) => expect(ids.has(`video-${video.id}`)).toBe(true));
    linksData.forEach((link) => expect(link.description).not.toMatch(/\{\w+\}/));
  });
});

describe('fillTemplate', () => {
  it('troca os marcadores conhecidos e mantem os desconhecidos', () => {
    expect(fillTemplate('{unidade}, {anos} anos', { unidade: 'FT', anos: 'quatro' })).toBe('FT, quatro anos');
    expect(fillTemplate('canal {canal} e {outro}', { canal: 'X' })).toBe('canal X e {outro}');
  });
});
