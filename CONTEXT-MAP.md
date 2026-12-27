# Context Map: Guia Unicamp Limeira

Mapa oficial dos macro-dominios do portal **Guia Unicamp Limeira**, abrangendo os campi da Faculdade de Tecnologia FT e da Faculdade de Ciencias Aplicadas FCA na Universidade Estadual de Campinas em Limeira.

Este documento segue as diretrizes de `docs/agents/domain.md` e a arquitetura de monolito modular orientada a dominios definida na ADR 0011 e na ADR 0012.

## Glossario Global e Decisoes Transversais

- **Glossario canonico unificado FT e FCA:** `CONTEXT.md`
- **Decisoes Arquiteturais do Sistema:** `docs/adr/` da ADR 0001 a ADR 0015
- **Planejamento, RFCs e Arquitetura de Times:** `docs/planejamento/` e `docs/rfcs/`
- **Mapeamento Oficial de PPCs e Grades DAC 2020 a 2027:** `docs/projeto_pedagogico/relatorio-geral.md`

## Macro-Dominios do Produto

### 1. Academico e Cursos
- **Escopo:** Catalogo oficial dos catorze cursos da Unicamp Limeira, sete da FT e sete da FCA, grades curriculares por ano de ingresso, vetores semanais DAC, pre-requisitos, regras de CR e CP, calendario academico, extensao universitaria, TCC, monitoria PAD, iniciacao cientifica e intercambio DERI.
- **Rotas principais:** `/academico`, `/cursos`, `/cursos/[slug]`
- **Fontes de dados e modulos:** `src/data/courses.ts`, `src/data/curricula.ts`, `src/data/academic.ts`, `src/content/data/courses.json`, `src/content/data/curricula/`, `src/content/courses/`
- **Documentacao de apoio:** `docs/projeto_pedagogico/`, `docs/rfcs/rfc-03-academico-e-cursos.md`

### 2. Campus e Cidade
- **Escopo:** Vida universitaria nos Campi I e II de Limeira, guia do calouro, Restaurante Universitario, transporte circular interno e fretado intercampi Linha 84, moradia estudantil, mapas do entorno, infraestrutura de salas e laboratorios, permanencia estudantil DEAPE e atendimento institucional.
- **Rotas principais:** `/calouros`, `/campus`, `/links`
- **Fontes de dados e modulos:** `src/content/base/pages/calouros.json`, `src/content/base/pages/campus.json`, `src/data/links.ts`, `src/data/calouros.ts`
- **Documentacao de apoio:** `docs/rfcs/rfc-04-campus-e-cidade.md`

### 3. Carreira e Ferramentas
- **Escopo:** Estagio obrigatorio e nao obrigatorio, regulamentos da DEAPE, trilhas tecnicas de carreira, modelos de curriculo em LaTeX, calculadora de horas complementares, estudos assistidos por IA, busca semantica hibrida com Gemini e ferramentas estudantis.
- **Rotas principais:** `/carreira`, `/estudos-ia`
- **Fontes de dados e modulos:** `src/data/complementaryHours.ts`, `src/data/careerExpanded.ts`, `src/services/searchEngine/`, `src/components/ComplementaryHoursCalculator/`, `src/components/SearchModal/`
- **Documentacao de apoio:** `docs/rfcs/rfc-05-carreira-e-ferramentas.md`

### 4. Comunidade e Legado
- **Escopo:** Mural interativo de duvidas, vitrine de organizacoes estudantis, centros academicos, empresas juniores, ligas, atleticas, parceiros locais de Limeira, estatisticas de uso do portal, historico de versoes e governanca open source.
- **Rotas principais:** `/duvidas`, `/estatisticas`, `/versoes`
- **Fontes de dados e modulos:** `src/data/organizations.ts`, `src/data/faq.ts`, `src/lib/mural.ts`, `src/content/data/organizations.json`
- **Documentacao de apoio:** `docs/rfcs/rfc-06-comunidade-e-legado.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`

### 5. Plataforma, Personalizacao e Design System
- **Escopo:** Preferencias do estudante em cookie unico, personalizacao por curso e ano de ingresso, quiz de boas-vindas, mecanismo de temas por curso no modo claro e modo escuro unico, biblioteca interativa de componentes, acessibilidade WCAG AA e telemetria.
- **Rotas principais:** `/`, `/componentes`
- **Fontes de dados e modulos:** `src/modules/preferences/`, `src/modules/theme/`, `src/modules/componentLibrary/`, `src/content/themes/`, `src/sectionCoordinator/`
- **Documentacao de apoio:** `docs/adr/0011-arquitetura-modular-desacoplada-e-orientada-a-dominios.md`, `docs/adr/0013-personalizacao-por-curso-com-cookie-e-conteudo-base.md`, `docs/adr/0014-mecanismo-de-temas-por-curso.md`, `docs/adr/0015-modo-escuro-unico-e-temas-de-curso-no-modo-claro.md`
