import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { linksData } from '../data/links';
import { courseComparisonData, graduationChecklistData, padComparisonData } from '../data/academic';
import { organizationsData } from '../data/organizations';
import { localPartnersData } from '../data/localPartners';
import { geminiSyllabusPrompt } from '../data/prompts';
import { searchIndex } from '../data/searchIndex';
import { faqData } from '../data/faq';
import { headerNavSections } from '../data/headerTopics';
import { versionsData } from '../data/versions';
import { academicMilestonesData, canonicalAcademicResources } from '../data/academicCalendar';
import { PROJECT_SUPPORT_EMAIL, PROJECT_CONTRIBUTING_URL } from '../data/contacts';
import { audienceProfiles } from '../data/audienceProfiles';
import { welcomeQuizSteps } from '../data/welcomeQuiz';
import { buildRecommendation } from '../lib/quizRecommendation';
import {
  CourseId,
  JourneyStage,
  StudentPriority,
  StudentAvailability,
} from '../types/studentProfile';

describe('Conformidade com ADR 0001: Ausência de Travessão, Parênteses e Emojis', () => {
  const forbiddenPunctuation = /[—–]/;
  const parenthesesPattern = /[()]/;
  const emojiPattern = /[\uD800-\uDBFF][\uDC00-\uDFFF]/;

  it('textos de links não devem violar o ADR 0001', () => {
    linksData.forEach((link) => {
      expect(link.title).not.toMatch(forbiddenPunctuation);
      expect(link.title).not.toMatch(parenthesesPattern);
      expect(link.title).not.toMatch(emojiPattern);

      expect(link.description).not.toMatch(forbiddenPunctuation);
      expect(link.description).not.toMatch(parenthesesPattern);
      expect(link.description).not.toMatch(emojiPattern);
    });
  });

  it('textos de academic não devem violar o ADR 0001', () => {
    courseComparisonData.forEach((row) => {
      expect(row.criterion).not.toMatch(forbiddenPunctuation);
      expect(row.criterion).not.toMatch(parenthesesPattern);
      expect(row.bsi).not.toMatch(forbiddenPunctuation);
      expect(row.bsi).not.toMatch(parenthesesPattern);
      expect(row.tads).not.toMatch(forbiddenPunctuation);
      expect(row.tads).not.toMatch(parenthesesPattern);
    });

    graduationChecklistData.forEach((item) => {
      expect(item.title).not.toMatch(forbiddenPunctuation);
      expect(item.title).not.toMatch(parenthesesPattern);
      expect(item.description).not.toMatch(forbiddenPunctuation);
      expect(item.description).not.toMatch(parenthesesPattern);
      expect(item.detail).not.toMatch(forbiddenPunctuation);
      expect(item.detail).not.toMatch(parenthesesPattern);
    });

    padComparisonData.forEach((row) => {
      expect(row.criterion).not.toMatch(forbiddenPunctuation);
      expect(row.criterion).not.toMatch(parenthesesPattern);
      expect(row.withScholarship).not.toMatch(forbiddenPunctuation);
      expect(row.withScholarship).not.toMatch(parenthesesPattern);
      expect(row.withoutScholarship).not.toMatch(forbiddenPunctuation);
      expect(row.withoutScholarship).not.toMatch(parenthesesPattern);
    });
  });

  it('textos de organizações não devem violar o ADR 0001', () => {
    organizationsData.forEach((org) => {
      expect(org.name).not.toMatch(forbiddenPunctuation);
      expect(org.name).not.toMatch(parenthesesPattern);
      expect(org.description).not.toMatch(forbiddenPunctuation);
      expect(org.description).not.toMatch(parenthesesPattern);
      expect(org.categoryLabel).not.toMatch(forbiddenPunctuation);
      expect(org.categoryLabel).not.toMatch(parenthesesPattern);
      if (org.recruitmentPeriod) {
        expect(org.recruitmentPeriod).not.toMatch(forbiddenPunctuation);
        expect(org.recruitmentPeriod).not.toMatch(parenthesesPattern);
        expect(org.recruitmentPeriod).not.toMatch(emojiPattern);
      }
    });
  });

  it('textos de parceiros locais não devem violar o ADR 0001', () => {
    localPartnersData.forEach((partner) => {
      expect(partner.name).not.toMatch(forbiddenPunctuation);
      expect(partner.name).not.toMatch(parenthesesPattern);
      expect(partner.name).not.toMatch(emojiPattern);

      expect(partner.categoryLabel).not.toMatch(forbiddenPunctuation);
      expect(partner.categoryLabel).not.toMatch(parenthesesPattern);
      expect(partner.categoryLabel).not.toMatch(emojiPattern);

      expect(partner.description).not.toMatch(forbiddenPunctuation);
      expect(partner.description).not.toMatch(parenthesesPattern);
      expect(partner.description).not.toMatch(emojiPattern);

      expect(partner.studentBenefit).not.toMatch(forbiddenPunctuation);
      expect(partner.studentBenefit).not.toMatch(parenthesesPattern);
      expect(partner.studentBenefit).not.toMatch(emojiPattern);

      expect(partner.referenceAddress).not.toMatch(forbiddenPunctuation);
      expect(partner.referenceAddress).not.toMatch(parenthesesPattern);
      expect(partner.referenceAddress).not.toMatch(emojiPattern);
    });
  });

  it('textos de academicCalendar não devem violar o ADR 0001', () => {
    academicMilestonesData.forEach((milestone) => {
      expect(milestone.title).not.toMatch(forbiddenPunctuation);
      expect(milestone.title).not.toMatch(parenthesesPattern);
      expect(milestone.title).not.toMatch(emojiPattern);

      expect(milestone.description).not.toMatch(forbiddenPunctuation);
      expect(milestone.description).not.toMatch(parenthesesPattern);
      expect(milestone.description).not.toMatch(emojiPattern);

      expect(milestone.typicalPeriod).not.toMatch(forbiddenPunctuation);
      expect(milestone.typicalPeriod).not.toMatch(parenthesesPattern);
      expect(milestone.typicalPeriod).not.toMatch(emojiPattern);

      expect(milestone.actionGuidance).not.toMatch(forbiddenPunctuation);
      expect(milestone.actionGuidance).not.toMatch(parenthesesPattern);
      expect(milestone.actionGuidance).not.toMatch(emojiPattern);

      expect(milestone.criticalRisk).not.toMatch(forbiddenPunctuation);
      expect(milestone.criticalRisk).not.toMatch(parenthesesPattern);
      expect(milestone.criticalRisk).not.toMatch(emojiPattern);
    });

    canonicalAcademicResources.forEach((res) => {
      expect(res.title).not.toMatch(forbiddenPunctuation);
      expect(res.title).not.toMatch(parenthesesPattern);
      expect(res.title).not.toMatch(emojiPattern);

      expect(res.description).not.toMatch(forbiddenPunctuation);
      expect(res.description).not.toMatch(parenthesesPattern);
      expect(res.description).not.toMatch(emojiPattern);
    });
  });

  it('o prompt estruturado do Gemini não deve violar o ADR 0001', () => {
    expect(geminiSyllabusPrompt).not.toMatch(forbiddenPunctuation);
    expect(geminiSyllabusPrompt).not.toMatch(parenthesesPattern);
    expect(geminiSyllabusPrompt).not.toMatch(emojiPattern);
  });

  it('textos de searchIndex não devem violar o ADR 0001', () => {
    searchIndex.forEach((doc) => {
      expect(doc.title).not.toMatch(forbiddenPunctuation);
      expect(doc.title).not.toMatch(parenthesesPattern);
      expect(doc.title).not.toMatch(emojiPattern);

      expect(doc.summary).not.toMatch(forbiddenPunctuation);
      expect(doc.summary).not.toMatch(parenthesesPattern);
      expect(doc.summary).not.toMatch(emojiPattern);

      doc.keywords.forEach((kw) => {
        expect(kw).not.toMatch(forbiddenPunctuation);
        expect(kw).not.toMatch(parenthesesPattern);
        expect(kw).not.toMatch(emojiPattern);
      });
    });
  });

  it('textos de faqData não devem violar o ADR 0001', () => {
    faqData.forEach((item) => {
      expect(item.question).not.toMatch(forbiddenPunctuation);
      expect(item.question).not.toMatch(parenthesesPattern);
      expect(item.question).not.toMatch(emojiPattern);

      item.answer.forEach((p) => {
        expect(p).not.toMatch(forbiddenPunctuation);
        expect(p).not.toMatch(parenthesesPattern);
        expect(p).not.toMatch(emojiPattern);
      });

      item.keywords.forEach((kw) => {
        expect(kw).not.toMatch(forbiddenPunctuation);
        expect(kw).not.toMatch(parenthesesPattern);
        expect(kw).not.toMatch(emojiPattern);
      });

      if (item.links) {
        item.links.forEach((l) => {
          expect(l.label).not.toMatch(forbiddenPunctuation);
          expect(l.label).not.toMatch(parenthesesPattern);
          expect(l.label).not.toMatch(emojiPattern);
        });
      }
    });
  });

  it('textos de headerNavSections não devem violar o ADR 0001', () => {
    headerNavSections.forEach((section) => {
      expect(section.label).not.toMatch(forbiddenPunctuation);
      expect(section.label).not.toMatch(parenthesesPattern);
      expect(section.label).not.toMatch(emojiPattern);

      expect(section.description).not.toMatch(forbiddenPunctuation);
      expect(section.description).not.toMatch(parenthesesPattern);
      expect(section.description).not.toMatch(emojiPattern);

      section.topics.forEach((topic) => {
        expect(topic.title).not.toMatch(forbiddenPunctuation);
        expect(topic.title).not.toMatch(parenthesesPattern);
        expect(topic.title).not.toMatch(emojiPattern);

        expect(topic.tag).not.toMatch(forbiddenPunctuation);
        expect(topic.tag).not.toMatch(parenthesesPattern);
        expect(topic.tag).not.toMatch(emojiPattern);
      });
    });
  });

  it('documentos ADR e CONTEXT.md não devem violar o ADR 0001', () => {
    const docs = [
      'docs/adr/0001-estilo-textual-sem-marcas-artificiais.md',
      'docs/adr/0002-responsividade-mobile-first.md',
      'docs/adr/0003-acessibilidade-digital-wcag.md',
      'docs/adr/0003-adocao-squash-merge-branchs.md',
      'docs/adr/0004-adocao-github-issues-kanban.md',
      'docs/adr/0004-desacoplamento-de-informacoes-volateis.md',
      'docs/adr/0005-concisao-e-clareza-orientada-a-essencia.md',
      'docs/adr/0006-otimizacao-continua-guiada-por-telemetria.md',
      'docs/adr/0007-hospedagem-na-vercel-com-analytics-integrado.md',
      'docs/adr/0008-versionamento-semantico-releases-automaticos-e-protecao-de-branch.md',
      'docs/adr/0009-adocao-eslint-padronizacao-codigo.md',
      'docs/adr/0010-fluxo-de-branches-git-flow-com-integracao-em-dev-e-promocao-para-main.md',
      'docs/adr/0011-arquitetura-modular-desacoplada-e-orientada-a-dominios.md',
      'docs/adr/0013-personalizacao-por-curso-com-cookie-e-conteudo-base.md',
      'docs/agents/dev-flow.md',
      'docs/agents/issue-tracker.md',
      'CONTEXT.md'
    ];
    docs.forEach((docPath) => {
      const fullPath = path.resolve(process.cwd(), docPath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        expect(content).not.toMatch(forbiddenPunctuation);
        expect(content).not.toMatch(parenthesesPattern);
      }
    });
  });

  it('o workflow ai-gatekeeper deve conter a protecao de branch que restringe PRs para main apenas a dev', () => {
    const workflowPath = path.resolve(process.cwd(), '.github/workflows/ai-gatekeeper.yml');
    const content = fs.readFileSync(workflowPath, 'utf8');
    expect(content).toContain('Validate PR Target Branch Policy');
    expect(content).toContain("base_ref == 'main'");
    expect(content).toContain('head_ref }}" != "dev"');
  });

  it('o workflow ai-gatekeeper deve executar tanto os testes quanto o build de producao', () => {
    const workflowPath = path.resolve(process.cwd(), '.github/workflows/ai-gatekeeper.yml');
    const content = fs.readFileSync(workflowPath, 'utf8');
    expect(content).toContain('Run Production Build');
    expect(content).toContain('npm run build');
    expect(content).toContain('BUILD_FAILED');
  });

  it('textos de versionsData nao devem violar o ADR 0001', () => {
    versionsData.forEach((rel) => {
      expect(rel.title).not.toMatch(forbiddenPunctuation);
      expect(rel.title).not.toMatch(parenthesesPattern);
      expect(rel.title).not.toMatch(emojiPattern);

      rel.highlights.forEach((h) => {
        expect(h).not.toMatch(forbiddenPunctuation);
        expect(h).not.toMatch(parenthesesPattern);
        expect(h).not.toMatch(emojiPattern);
      });
    });
  });

  it('textos de audienceProfiles nao devem violar o ADR 0001', () => {
    audienceProfiles.forEach((profile) => {
      expect(profile.label).not.toMatch(forbiddenPunctuation);
      expect(profile.label).not.toMatch(parenthesesPattern);
      expect(profile.label).not.toMatch(emojiPattern);

      expect(profile.summary).not.toMatch(forbiddenPunctuation);
      expect(profile.summary).not.toMatch(parenthesesPattern);
      expect(profile.summary).not.toMatch(emojiPattern);

      profile.anchors.forEach((anchor) => {
        expect(anchor.title).not.toMatch(forbiddenPunctuation);
        expect(anchor.title).not.toMatch(parenthesesPattern);
        expect(anchor.title).not.toMatch(emojiPattern);
      });
    });
  });

  it('textos de contatos institucionais nao devem violar o ADR 0001', () => {
    expect(PROJECT_SUPPORT_EMAIL).not.toMatch(forbiddenPunctuation);
    expect(PROJECT_SUPPORT_EMAIL).not.toMatch(parenthesesPattern);
    expect(PROJECT_SUPPORT_EMAIL).not.toMatch(emojiPattern);

    expect(PROJECT_CONTRIBUTING_URL).not.toMatch(forbiddenPunctuation);
    expect(PROJECT_CONTRIBUTING_URL).not.toMatch(parenthesesPattern);
    expect(PROJECT_CONTRIBUTING_URL).not.toMatch(emojiPattern);
  });

  it('textos do quiz de boas vindas nao devem violar o ADR 0001', () => {
    welcomeQuizSteps.forEach((step) => {
      expect(step.title).not.toMatch(forbiddenPunctuation);
      expect(step.title).not.toMatch(parenthesesPattern);
      expect(step.title).not.toMatch(emojiPattern);

      expect(step.question).not.toMatch(forbiddenPunctuation);
      expect(step.question).not.toMatch(parenthesesPattern);
      expect(step.question).not.toMatch(emojiPattern);

      step.options.forEach((option) => {
        expect(option.label).not.toMatch(forbiddenPunctuation);
        expect(option.label).not.toMatch(parenthesesPattern);
        expect(option.label).not.toMatch(emojiPattern);

        expect(option.description).not.toMatch(forbiddenPunctuation);
        expect(option.description).not.toMatch(parenthesesPattern);
        expect(option.description).not.toMatch(emojiPattern);
      });
    });
  });

  it('mensagens de recomendacao do quiz nao devem violar o ADR 0001', () => {
    const courses: CourseId[] = ['bsi', 'tads'];
    const stages: JourneyStage[] = ['calouro', 'meio', 'formando'];
    const priorities: StudentPriority[] = ['mercado', 'pesquisa', 'empreendedorismo', 'cicloBasico'];
    const availabilities: StudentAvailability[] = ['baixa', 'media', 'alta'];

    courses.forEach((course) => {
      stages.forEach((stage) => {
        priorities.forEach((priority) => {
          availabilities.forEach((availability) => {
            const rec = buildRecommendation({ course, stage, priority, availability });

            rec.sections.forEach((section) => {
              expect(section.label).not.toMatch(forbiddenPunctuation);
              expect(section.label).not.toMatch(parenthesesPattern);
              expect(section.label).not.toMatch(emojiPattern);

              expect(section.reason).not.toMatch(forbiddenPunctuation);
              expect(section.reason).not.toMatch(parenthesesPattern);
              expect(section.reason).not.toMatch(emojiPattern);
            });

            rec.pitfalls.forEach((pitfall) => {
              expect(pitfall).not.toMatch(forbiddenPunctuation);
              expect(pitfall).not.toMatch(parenthesesPattern);
              expect(pitfall).not.toMatch(emojiPattern);
            });

            expect(rec.balanceMessage).not.toMatch(forbiddenPunctuation);
            expect(rec.balanceMessage).not.toMatch(parenthesesPattern);
            expect(rec.balanceMessage).not.toMatch(emojiPattern);
          });
        });
      });
    });
  });
});

describe('Conformidade com ADR 0004: Desacoplamento de Informações Voláteis', () => {
  it('não deve conter horários exatos de refeições ou transporte hardcoded nas páginas de campus e links', () => {
    const campusFile = fs.readFileSync(path.resolve(process.cwd(), 'src/content/base/pages/campus.json'), 'utf8');
    const linksFile = fs.readFileSync(path.resolve(process.cwd(), 'src/app/links/page.tsx'), 'utf8');
    const calourosFile = fs.readFileSync(path.resolve(process.cwd(), 'src/content/base/pages/calouros.json'), 'utf8');

    // Nao deve conter frases com horarios rigidos transcritos no texto
    expect(campusFile).not.toMatch(/onze às catorze/i);
    expect(campusFile).not.toMatch(/dezessete e trinta/i);
    expect(campusFile).not.toMatch(/seis e quarenta até/i);
    expect(campusFile).not.toMatch(/15 páginas/i);

    // Links page e Calouros page nao devem prometer horarios no texto estatico
    expect(linksFile).not.toMatch(/horários de transporte/i);
    expect(calourosFile).not.toMatch(/onze às catorze/i);
    expect(calourosFile).not.toMatch(/dezessete e trinta/i);
  });

  it('todos os links para servicos de transporte e refeicao devem apontar para dominios canonicos oficiais', () => {
    const canonicalDomains = [
      'unicamp.br',
      'prefeituralimeira.unicamp.br',
      'ft.unicamp.br',
      'dac.unicamp.br'
    ];

    const criticalLinks = linksData.filter((l) =>
      ['intercamp-info', 'intercamp-reserva', 'circular-info', 'circular-horarios', 'ru-info', 'ru-cardapio'].includes(l.id)
    );

    expect(criticalLinks.length).toBe(6);
    criticalLinks.forEach((link) => {
      const url = new URL(link.url);
      const isOfficial = canonicalDomains.some((d) => url.hostname.endsWith(d));
      expect(isOfficial).toBe(true);
    });
  });

  it('cada parceiro local deve expor um link canonico valido sem dados volateis', () => {
    const volatilePattern = /R\$|reais|cardapio|cardápio|%/i;
    localPartnersData.forEach((partner) => {
      const url = new URL(partner.officialUrl);
      expect(url.protocol).toBe('https:');
      const isCanonical =
        url.hostname === 'wa.me' ||
        url.hostname === 'api.whatsapp.com' ||
        /\.[a-z]{2,}$/i.test(url.hostname);
      expect(isCanonical).toBe(true);
      expect(partner.description).not.toMatch(volatilePattern);
      expect(partner.studentBenefit).not.toMatch(volatilePattern);
    });
  });

  it('todos os links de academicCalendar devem apontar para dominios canonicos oficiais', () => {
    const canonicalDomains = [
      'unicamp.br',
      'prefeituralimeira.unicamp.br',
      'ft.unicamp.br',
      'dac.unicamp.br'
    ];

    canonicalAcademicResources.forEach((res) => {
      const url = new URL(res.url);
      const isOfficial = canonicalDomains.some((d) => url.hostname.endsWith(d));
      expect(isOfficial).toBe(true);
    });

    academicMilestonesData.forEach((milestone) => {
      const url = new URL(milestone.officialUrl);
      const isOfficial = canonicalDomains.some((d) => url.hostname.endsWith(d));
      expect(isOfficial).toBe(true);
    });
  });
});

describe('Conformidade com ADR 0003: Acessibilidade Digital e Recursos Ativos', () => {
  it('o layout global deve conter link de salto para conteudo, id no main e AccessibilityWidget', () => {
    const layoutContent = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(layoutContent).toContain('skipLink');
    expect(layoutContent).toContain('href="#main-content"');
    expect(layoutContent).toContain('id="main-content"');
    expect(layoutContent).toContain('AccessibilityWidget');
  });

  it('as folhas de estilo globais devem conter foco visivel, skipLink e reducao de movimento', () => {
    const scssContent = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/globals.scss'), 'utf8');
    expect(scssContent).toContain(':focus-visible');
    expect(scssContent).toContain('.skipLink');
    expect(scssContent).toContain('prefers-reduced-motion');
    expect(scssContent).toContain('data-font-size');
    expect(scssContent).toContain('data-color-filter');
  });

  it('o AccessibilityWidget deve prover suporte a daltonismo, escala de fonte e auxilio auditivo', () => {
    // As opcoes de fonte e de cor ficam no texto de interface do widget.
    const widgetContent = [
      'src/components/AccessibilityWidget/AccessibilityWidget.tsx',
      'src/content/ui/accessibility.json',
    ]
      .map((file) => fs.readFileSync(path.resolve(process.cwd(), file), 'utf8'))
      .join('\n');
    expect(widgetContent).toContain('protanopia');
    expect(widgetContent).toContain('deuteranopia');
    expect(widgetContent).toContain('tritanopia');
    expect(widgetContent).toContain('achromatopsia');
    expect(widgetContent).toContain('high-contrast-yellow');
    expect(widgetContent).toContain('normal');
    expect(widgetContent).toContain('large');
    expect(widgetContent).toContain('extralarge');
    expect(widgetContent).toContain('VLibras');
  });
});
