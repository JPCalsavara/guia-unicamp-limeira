# ADR 0014: Mecanismo de Temas Visuais por Curso

## Status
Aceita

## Data
2026-12-22

## Contexto

A ADR 0013 tornou o conteudo resolvivel por curso, mas o visual continuava unico. Os design tokens de `src/styles/_tokens.scss` ja permitiam trocar o tema do site inteiro, porem nada aplicava um tema conforme o curso salvo, e cerca de 30 pontos dos modulos SCSS usavam o azul Unicamp ou o verde da FT direto da paleta, em vez dos tokens de marca e destaque. Um tema de curso nao alcancaria esses pontos.

Queremos que cada curso possa ter identidade visual propria sem tocar em componentes nem em conteudo, e que o primeiro tema, de Engenharia Ambiental, sirva de prova de que tema, conteudo e estilo estao desacoplados. Depois vieram dois temas de grupo: engenharias, com a fonte IBM Plex Sans, comum a todas as engenharias, inclusive a Ambiental, e fca, com a fonte Source Sans 3, comum aos cursos da FCA que nao sao engenharia. O tema ambiental segue registrado e visivel na biblioteca de componentes, sem curso ligado.

## Decisao

1. Contrato fechado de tokens tematicos:
   `src/modules/theme/contract.ts` lista os tokens que um tema pode trocar, com o tipo de valor aceito em cada um: cor, medida, sombra, borda ou fonte. Entram cores semanticas, a familia tipografica, raios, sombras e tokens de componente. Uma fonte de tema so pode ser uma das listadas em `THEME_FONT_VARIABLES`, carregadas no layout raiz via next/font sem pre-carregamento, para que o navegador so a baixe quando um tema ativo a usa. Para abrir um novo ponto de personalizacao, o componente passa a ler um token com valor padrao igual ao visual atual, e o token entra no contrato.

2. Temas como dados:
   Cada tema e um JSON em `src/content/themes`, registrado em `src/content/themes/index.ts` junto do mapa de curso para tema. Varios cursos podem dividir um tema. Curso sem entrada usa o tema base. Um tema pode estender outro pelo campo `extends`, herdando os tokens dele com os proprios por cima. Cada curso com tema tem o seu JSON em `src/content/themes/cursos/<curso>.json`, que estende o tema do grupo sem trocar tokens; para dar identidade propria ao curso basta acrescentar tokens nesse arquivo. Tema base inexistente ou heranca circular interrompe o build. O tema e validado no carregamento: token fora do contrato ou valor fora do formato interrompe o build. Os formatos aceitos nao admitem chaves, ponto e virgula nem sinais de tag, entao o CSS gerado nao escapa do seletor do tema.

3. CSS gerado no build:
   O layout raiz inclui `ThemeStyles`, que gera um seletor `[data-course-theme='<tema>']` por tema. Nenhum SCSS e escrito a mao por tema. Aliases do tema base que dependem de outro token, como `--color-success`, sao declarados de novo dentro do seletor para seguir o tema tambem em escopos parciais.

4. Aplicacao pelo curso salvo, sem piscar:
   Um script curto no head le o cookie `ft_prefs` e marca o html antes da primeira pintura. Depois da hidratacao, o modulo de preferencias, que continua sendo a unica costura que escreve atributos no documento, atualiza a marca quando o curso muda. As paginas continuam estaticas.

5. Tema em escopo:
   `ThemeScope` aplica um tema a um trecho. A pagina `/cursos/<curso>` usa o tema do proprio curso, qualquer que seja o curso salvo.

6. Paleta direta apenas para cores de categoria:
   Cores de marca nos modulos SCSS passam a usar tokens semanticos. Cores que distinguem categorias de dado, como os tipos de link ou os selos de organizacao, seguem na paleta, porque nao representam a marca.

## Consequencias

Positivas:
Um curso ganha tema novo acrescentando um JSON e uma linha no registro, sem tocar em componentes nem em conteudo.
O teste de acessibilidade cromatica valida o contraste WCAG de todo tema registrado, entao um tema ilegivel nao passa na CI.
A mesma pagina, com o mesmo conteudo, muda de identidade so pelo tema, o que torna a separacao verificavel.

Negativas:
O script anterior a pintura e um trecho de JavaScript em linha; uma politica de seguranca de conteudo futura precisara de nonce ou hash para ele.
Dentro de um `ThemeScope`, o fundo da pagina e a navegacao seguem o tema do html, pois ficam fora do trecho.
Variantes escuras por tema nao serao feitas: a ADR 0015 define um modo escuro unico, que troca as cores do tema e mantem forma e tipografia.
