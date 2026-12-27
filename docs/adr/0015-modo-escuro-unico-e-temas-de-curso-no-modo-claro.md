# ADR 0015: Modo Escuro Unico e Temas de Curso Apenas no Modo Claro

## Status
Aceita

## Data
2026-12-24

## Contexto

A issue 73 removeu o modo escuro junto da estetica de editor, e a ADR 0014 deixou variantes escuras por tema para o futuro. Pessoas que estudam a noite e quem prefere menos brilho pediram o modo escuro de volta. Manter uma variante escura para cada tema de curso multiplicaria o trabalho de desenho e de verificacao de contraste a cada curso novo.

## Decisao

1. Modo escuro unico:
   Um so conjunto de tokens escuros, em `src/styles/_dark-mode.scss`, sobre o seletor `:root[data-theme='dark']`. Ele sobrescreve apenas tokens semanticos do tema base e nao conhece cursos.

2. Temas de curso apenas no modo claro:
   O CSS gerado por `src/modules/theme/css.ts` prefixa cada seletor de tema com `:root:not([data-theme='dark'])`. No modo escuro nenhum tema de curso vale, nem no html nem em `ThemeScope`, entao cor, fonte, raios e sombras voltam ao visual base escuro. O atributo do tema do curso continua no html, e o tema volta sozinho quando a pessoa retorna ao modo claro.

3. Preferencia no cookie:
   A escolha fica no campo `colorMode` do cookie `ft_prefs`. O script anterior a pintura de `ThemeStyles` marca o html com o modo escuro salvo antes da primeira pintura, junto do tema do curso. Depois da hidratacao, o modulo de preferencias segue como a unica costura que escreve atributos no documento.

4. Claro como padrao:
   Sem escolha salva, o portal abre no modo claro, para que a identidade de cada curso apareca por padrao. Seguir a preferencia do sistema operacional fica como evolucao possivel.

5. Texto sobre marca por token:
   Texto sobre fundo de marca ou de destaque usa `--color-on-brand` e `--color-on-accent`, e nao branco fixo, porque no escuro a marca fica clara e o texto sobre ela fica escuro. Cores de categoria usadas como texto ganham tokens proprios, `--color-category-*`, que seguem o modo e nao o tema do curso.

## Consequencias

Positivas:
Um curso novo ganha tema sem precisar de variante escura.
O teste de acessibilidade cromatica confere o contraste WCAG dos tokens escuros nas mesmas exigencias do tema base.
Quem escolhe o escuro tem a mesma experiencia em qualquer curso.

Negativas:
No modo escuro a identidade visual do curso some por completo, inclusive a fonte.
Selos de categoria com fundo pastel, como os tipos de link e as organizacoes, mantem o fundo claro no escuro. O contraste segue valido, mas o brilho destoa e pode ganhar tokens proprios depois.
