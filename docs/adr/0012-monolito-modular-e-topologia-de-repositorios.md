# ADR 0012: Monolito Modular no Next.js, Gatilho para NestJS e Topologia de Repositorios

## Status
Proposta

## Data
2026-12-11

## Contexto

Com a expansao do Guia Unicamp Limeira para novos dominios na Release 1 e Release 2, incluindo autenticacao Unicamp com Supabase, motor de recomendacao, mural de escambo, jogo 2D isometrico e integracao com o Manual do Bixo, surgem duas decisoes estruturais para o time:

1. Avaliar se o backend deve nascer separado em NestJS para impor padroes de projeto e arquitetura corporativa, ou se permanece acoplado aos Route Handlers do Next.js na Vercel.
2. Definir quais subnucleos do ecossistema pertencem ao repositorio principal e quais devem evoluir em repositorios satelites independentes.

## Decisao

Adotar uma estrategia de evolucao incremental em dois eixos:

1. Backend em Monolito Modular com Gatilho para NestJS:
   Nas Releases 1 e 2, o backend permanece nos Route Handlers em `src/app/api/*` dentro do projeto Next.js hospedado na Vercel, integrado ao Supabase com PostgreSQL, Auth e Row Level Security.
   Toda regra de negocio, validacao de entrada e acesso a dados deve residir em `src/modules/<dominio>/`, mantendo os arquivos de `src/app/api/*` apenas como adaptadores finos de transporte HTTP sem logica de dominio.
   A extracao para um servico dedicado em NestJS sera acionada somente quando houver necessidade objetiva de WebSockets persistentes, processamento assincrono que exceda o timeout serverless, ou consumo simultaneo por clientes nativos externos mantidos por uma equipe dedicada de backend.

2. Topologia de Repositorios Core e Satelites por Contrato:
   O repositorio principal `guia-unicamp-limeira` concentra o portal web, o BFF e APIs do nucleo, o catalogo dos 14 cursos da FT e FCA, o mapa interativo de Limeira, a calculadora client-side de horas, o hub comunidade, o sistema de ranking e o mural de escambo.
   Subnucleos com ciclo de build, assets pesados ou governanca independente permanecem em repositorios satelites integrados por contrato:
   - `otbox/manual-do-bixo-ultimate`: fonte editorial externa sincronizada em Markdown para `/calouros` e acoplada opcionalmente via Vercel Rewrite em `/calouros/hq`.
   - Repositorio dedicado para o jogo isometrico da calourada adaptado de `MarceloSantosBMDev/SerrinhaGame`, evitando conflitos de engine Canvas com o build do Next.js e conectado ao portal em `/campus/jogo` por contrato JSON de missoes e pontos do mapa.
   - `NextRound` e `DevFolio`: repositorios independentes conectados apenas por contrato de exportacao de perfil e competencias.

## Consequencias

Positivas:
Zero custo adicional de infraestrutura e ausencia de cold start de servidores gratuitos durante picos da lista de aprovados.
Deploy unificado, compartilhamento direto de tipos TypeScript e conformidade imediata com a ADR 0011.
Autonomia para o time de jogo e mantenedores externos iterarem sem bloquear a esteira de integracao do portal principal.

Negativas:
A disciplina de separacao entre transporte HTTP e regra de negocio depende de revisao de codigo e do AI Quality Gatekeeper, pois o Next.js nao impoe modulos estritos em tempo de compilacao como o NestJS.
Integracoes com repositorios satelites exigem contratos JSON versionados e alinhamento periodico entre os lideres de nucleo.
