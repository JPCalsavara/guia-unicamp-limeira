import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { fillTemplate } from '../content/template';
import { COURSES, COURSE_IDS } from '../data/courses';
import { quizCourseStep } from '../data/welcomeQuiz';
import { linksData } from '../data/links';
import { careerVideosData } from '../data/careerExpanded';

const DATA_DIR = path.resolve(process.cwd(), 'src/content/data');
const MODULES_DIR = path.resolve(process.cwd(), 'src/data');

describe('Dados de dominio em JSON', () => {
  it('cada arquivo de src/content/data e lido por um modulo de src/data', () => {
    const sources = fs
      .readdirSync(MODULES_DIR)
      .filter((file) => file.endsWith('.ts'))
      .map((file) => fs.readFileSync(path.join(MODULES_DIR, file), 'utf8'))
      .join('\n');
    const unused = fs
      .readdirSync(DATA_DIR)
      .filter((file) => file.endsWith('.json'))
      .filter((file) => !sources.includes(`@/content/data/${file}`));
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
