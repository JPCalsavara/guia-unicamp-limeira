# ADR 0013: Personalizacao por Curso com Cookie de Preferencias e Conteudo Base como Fallback

## Status
Aceita

## Data
2026-12-16

## Contexto

A Release 1 recebe calouros dos 14 cursos de Limeira, cinco da FT e nove da FCA. Ate aqui o portal conhecia apenas BSI e TADS, guardava o perfil e a acessibilidade em chaves soltas de `localStorage` e escrevia o texto das paginas direto nos componentes. A issue 49 pede que o estudante escolha o curso uma unica vez e que a troca reflita na hora, sem recarregar a pagina.

Com a migracao das paginas para documentos JSON em `src/content/base/pages`, o conteudo ja pode ser resolvido por curso. Falta decidir onde a escolha fica guardada, onde a resolucao acontece e o que o curso sem dados recebe.

## Decisao

1. Catalogo unico em `src/data/courses.ts`:
   Os 14 cursos com id, campus, nome, sigla e `durationSemesters`. Os mapas de nome, sigla e duracao em `src/types/studentProfile.ts` derivam desse catalogo. A fase da jornada passa a sair da duracao do curso: primeiro ano e calouro, ultimo ano e formando, o restante e meio.

2. Campus apenas como filtro de interface:
   O seletor pergunta o campus e depois o curso, mas o campus nao entra no cookie, no contexto de preferencias, na rota nem na telemetria. O curso ja determina o campus.

3. Cookie `ft_prefs` como unica persistencia das preferencias:
   Um JSON com curso, ano, semestre, tamanho de fonte, filtro de cor e VLibras, com `Path=/`, `SameSite=Lax`, validade de um ano e `Secure` em HTTPS. Todo valor lido passa por saneamento, entao um cookie adulterado vira apenas preferencia vazia. Na primeira visita apos a mudanca, as chaves antigas de `localStorage` sao migradas para o cookie e apagadas somente se o cookie foi gravado. A fase da jornada continua em `localStorage`, porque e guiada pelo parametro `fase` da URL.

4. Conteudo base como fallback e ajustes por curso:
   `getGuidePage` recebe o curso opcional. Um curso pode registrar em `src/content/courses/index.ts` um `GuidePageOverride` por pagina, que troca o cabecalho, substitui ou acrescenta secoes por id e oculta secoes da base. Curso sem ajuste recebe o mesmo objeto da pagina base. O resultado do ajuste passa pela mesma validacao de blocos e icones da base.

5. Resolucao no cliente, sem middleware:
   As paginas usam o hook `useGuidePage`, que le o curso do contexto de preferencias. A troca de curso no seletor atualiza a pagina na hora e as rotas seguem estaticas na Vercel. Um middleware que reescrevesse para variantes por curso foi descartado por ora: exigiria recarregar a pagina na troca e tornaria dinamicas paginas que hoje sao estaticas, sem ganho enquanto nenhum curso tem ajuste proprio. O cookie ja fica legivel no servidor para quando houver variantes que justifiquem renderizacao por curso.

6. Curso em toda a telemetria:
   `trackEvent` acrescenta o curso do cookie a todo evento do Vercel Analytics e de `/api/telemetry` que nao traga o seu, alinhado a ADR 0006.

7. Paginas de curso em `/cursos/<curso>`:
   Cada curso do catalogo tem uma rota estatica gerada no build, e `/cursos` lista os cursos agrupados por campus com destaque para o curso salvo. O conteudo de cada pagina vem de `src/content/courses/<curso>/curso.json`, escolhido e auditado por uma pessoa da equipe de conteudo e registrado em `coursePages`. Curso sem documento proprio usa `src/content/base/pages/curso.json`. Os textos aceitam os marcadores `{curso}`, `{sigla}` e `{unidade}`, preenchidos a partir do catalogo.

## Consequencias

Positivas:
Os 14 cursos funcionam desde ja, com o conteudo base, e cada curso ganha texto proprio apenas acrescentando um JSON, sem tocar em componentes.
Preferencias num so lugar, com validacao, migracao automatica e leitura possivel no servidor.
A telemetria passa a permitir cortes por curso.

Negativas:
Um curso com ajuste mostra o conteudo base no primeiro quadro e troca apos a hidratacao, porque a resolucao acontece no cliente. Quando os ajustes reais chegarem pela coleta da issue 61, o custo desse quadro deve ser reavaliado frente a renderizacao por curso no servidor.
As duracoes dos cursos fora de BSI e TADS seguem a matriz regular e precisam ser conferidas na coleta da issue 61.
