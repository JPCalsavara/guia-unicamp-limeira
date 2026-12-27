# Guia Unicamp Limeira, FT e FCA

Portal informativo, acadêmico e de integração estudantil desenvolvido de forma colaborativa para os graduandos dos campi da Unicamp em Limeira, cobrindo os catorze cursos oficiais da **Faculdade de Tecnologia FT** no Campus I e da **Faculdade de Ciências Aplicadas FCA** no Campus II.

A plataforma adota arquitetura de monólito modular orientada a domínios em Next.js e TypeScript, design mobile-first, acessibilidade digital WCAG nível AA, temas visuais por curso e conformidade estrita com as decisões arquiteturais registradas em `docs/adr/`.

---

## 1. Como Rodar o Projeto Localmente

### Pré-requisitos
- Node.js versão 20 ou superior.
- Gerenciador de pacotes npm.
- Docker opcional, caso deseje executar os scripts de análise estatística de telemetria sem instalar Python localmente.

### Passo a Passo

1. Clone o repositório e configure o arquivo de ambiente local:
```bash
git clone https://github.com/JPCalsavara/guia-unicamp-limeira.git
cd guia-unicamp-limeira
cp .env.example .env.local
```

2. Instale as dependências:
```bash
npm ci
```

3. Execute em modo de desenvolvimento:
```bash
npm run dev
```
Acesse `http://localhost:3000` no navegador. Nenhuma chave de API externa é obrigatória para desenvolver ou executar os testes localmente.

4. Execute a suíte de testes automatizados e o linter:
```bash
npm test
npm run lint
```

5. Compile e rode a versão de produção:
```bash
npm run build
npm start
```

---

## 2. Rotas e Módulos do Portal

- `/`: Página inicial com diagnóstico rápido de perfil FT e FCA, atalhos por momento da graduação e destaques do campus.
- `/calouros`: Guia de acolhimento para ingressantes em Limeira, cobrindo matrícula, moradia, Restaurante Universitário, transporte circular, fretado Linha 84, carteirinha digital e bolsas DEAPE.
- `/academico`: Grades curriculares oficiais dos 14 cursos da FT e da FCA por ano de ingresso com seletor de unidade, popup do vetor semanal DAC, calculadora de horas complementares, coeficientes CR e CP, monitoria PAD, iniciação científica, TCC e intercâmbio DERI.
- `/cursos` e `/cursos/[slug]`: Índice geral e páginas dedicadas para todos os 7 cursos da FT e os 7 cursos da FCA com perfil do egresso, grade oficial, laboratórios e links canônicos da DAC.
- `/campus`: Infraestrutura física dos Campi I e II de Limeira, biblioteca, RU, organizações estudantis, parceiros locais e contatos institucionais.
- `/carreira`: Estágio curricular e extracurricular, trilha de processos seletivos, pesquisa de mercado e modelos de currículo em LaTeX.
- `/estudos-ia`: Boas práticas e prompts acadêmicos para o uso responsável de Inteligência Artificial na graduação.
- `/duvidas`: Central de dúvidas frequentes e mural interativo da comunidade.
- `/links`: Diretório unificado de sistemas oficiais da Unicamp, DAC, FT, FCA e acesso direto às páginas dos 14 cursos.
- `/componentes`, `/estatisticas` e `/versoes`: Biblioteca interativa de componentes, telemetria agregada e histórico de versões do portal.

---

## 3. Organização de Diretórios

```text
guia-unicamp-limeira/
├── CONTEXT-MAP.md                 # Mapa dos quatro macro-dominios do portal
├── CONTEXT.md                     # Glossario canonico de dominio FT e FCA
├── CONTRIBUTING.md                # Guia de contribuicao, ADR 0001 e Git Flow
├── CODE_OF_CONDUCT.md             # Codigo de conduta da comunidade
├── LICENSE                        # Licenca MIT para o codigo-fonte
├── CONTENT-LICENSE.md             # Licenca CC BY-SA 4.0 para conteudo editorial
├── .env.example                   # Modelo de variaveis de ambiente locais
├── docs/
│   ├── adr/                       # Decisoes arquiteturais de 0001 a 0015
│   ├── agents/                    # Guias operacionais para agentes e colaboradores
│   ├── planejamento/              # Templates de coleta de cursos e planos
│   ├── projeto_pedagogico/        # JSONs e relatorios oficiais dos PPCs FT e FCA
│   └── rfcs/                      # Especificacoes tecnicas por macro-dominio
├── scripts/                       # Vetorizacao de busca, auto-release e analytics
└── src/
    ├── app/                       # Rotas App Router do Next.js e APIs serverless
    ├── components/                # Componentes reutilizaveis com SCSS Modules
    ├── content/                   # Conteudo editorial, cursos, grades e temas em JSON
    ├── data/                      # Adaptadores tipados e contratos de dados
    ├── modules/                   # Modulos profundos de preferencias, tema e biblioteca UI
    ├── services/                  # Motor de busca hibrido local e adaptador Gemini
    └── styles/                    # Design tokens, modo escuro e mixins responsivos
```

---

## 4. Fluxo de Contribuição e Governança Open Source

Este projeto é aberto à comunidade estudantil da Unicamp sob licenciamento duplo: código-fonte sob **MIT** conforme `LICENSE` e conteúdo editorial sob **CC BY-SA 4.0** conforme `CONTENT-LICENSE.md`.

Consulte `CONTRIBUTING.md` antes de abrir um Pull Request. Em resumo:
- Branches de trabalho partem sempre de `dev` e são integradas em `dev` via **Squash and Merge** como commit único simplificado, conforme a ADR 0003 e a ADR 0010.
- A promoção de `dev` para `main` ocorre via **Merge Commit** após validação do `AI Quality Gatekeeper`, publicando automaticamente o release SemVer.

---

## 5. Telemetria e Otimização Contínua

O portal combina **Vercel Analytics** em produção com eventos anônimos de leitura por seção em `/api/telemetry`, conforme a ADR 0006 e a ADR 0007. Para gerar os gráficos analíticos localmente via Docker:

```bash
npm run analytics:docker
```

Para executar o diagnóstico de rotas que gera `src/data/analyticsInsights.json`:

```bash
npm run analytics:optimize
```
