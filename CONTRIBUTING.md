# Guia de Contribuicao do Guia Unicamp Limeira

Obrigado pelo interesse em ajudar a construir o Guia Unicamp Limeira para estudantes da Faculdade de Tecnologia FT e da Faculdade de Ciencias Aplicadas FCA. Contribuicoes de codigo, design, revisao editorial, relatos de cursos e links oficiais sao muito bem-vindas.

## 1. Como contribuir sem programar

Voce nao precisa saber programar para melhorar o portal:

- **Reportar erro ou link quebrado:** abra uma issue usando o modelo de relato de erro em `.github/ISSUE_TEMPLATE/bug_report.md`.
- **Sugerir conteudo ou atualizar informacoes de curso:** abra uma issue com o modelo `.github/ISSUE_TEMPLATE/content_suggestion.md` ou preencha o roteiro de coleta em `docs/planejamento/template-coleta-curso.md`.
- **Editar textos diretamente:** quase todo o texto do portal vive em arquivos JSON dentro de `src/content/`, faceis de revisar pelo proprio GitHub.

## 2. Configuracao local do ambiente

Requisitos: Node.js 20 ou superior e npm.

```bash
git clone https://github.com/JPCalsavara/guia-unicamp-limeira.git
cd guia-unicamp-limeira
cp .env.example .env.local
npm ci
npm run dev
```

Acesse `http://localhost:3000`. Nenhuma chave externa e obrigatoria para desenvolver ou rodar os testes localmente.

## 3. Fluxo de branches e Pull Requests, ADR 0003 e ADR 0010

1. Crie sua branch sempre a partir da branch `dev`, nunca a partir da `main`:
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b feat/123-descricao-curta
   ```
   Prefixos aceitos: `feat/`, `fix/`, `docs/`, `refactor/`, `chore/`, `style/`.
2. Utilize mensagens de commit no padrao Conventional Commits sem parenteses nem travessoes:
   `feat 123: adiciona atalho de grades da FCA`
3. Execute as validacoes antes de enviar:
   ```bash
   npm test
   npm run lint
   npm run build
   ```
4. Abra o Pull Request direcionado exclusivamente para a branch `dev`, incluindo `Closes #ID` na descricao.
5. Apos aprovacao da esteira `AI Quality Gatekeeper`, o merge em `dev` e feito via **Squash and Merge**, gerando um unico commit simplificado por issue.
6. A promocao de `dev` para `main` e feita exclusivamente pelos mantenedores via **Merge Commit**, disparando a publicacao automatica de release SemVer.

## 4. Regras editoriais e arquiteturais obrigatorias

Antes de abrir seu PR, confira os contratos verificados automaticamente pela suite de testes:

- **ADR 0001:** estilo textual limpo, sem parenteses circulares, sem travessoes e sem emojis decorativos nos textos, documentos e titulos de PR.
- **ADR 0002 e ADR 0003:** layout mobile-first e acessibilidade WCAG nivel AA com contraste validado e navegacao por teclado.
- **ADR 0004:** nunca fixe datas, precos, horarios ou cardapios volateis no codigo; aponte sempre para as fontes canonicas oficiais da Unicamp, DAC, FT, FCA ou Prefeitura do Campus.
- **ADR 0011:** mantenha dados em `src/content/` e `src/data/`, regras em `src/modules/` e apresentacao em `src/components/`.

## 5. Codigo de Conduta e Licencas

Ao participar deste projeto, voce concorda com o nosso `CODE_OF_CONDUCT.md`. O codigo submetido e licenciado sob MIT conforme `LICENSE` e o conteudo editorial sob CC BY-SA 4.0 conforme `CONTENT-LICENSE.md`.
