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

2. Topologia em Monorepo Inicial com Extracao sob Demanda:
   Na partida das Releases 1 e 2, o projeto adota um monorepo unico dividido em pastas por dominio e responsabilidade de frente, evitando sobrecarga prematura de multiplos repositorios.
   O monorepo concentra o portal web, o BFF e APIs do nucleo, o catalogo dos 14 cursos da FT e FCA, o mapa interativo de Limeira, a calculadora client-side de horas, o hub comunidade, o sistema de ranking, o mural de escambo, a integracao do Manual do Bicho e o modulo do jogo isometrico da calourada.
   A separacao em repositorios satelites independentes sera acionada apenas quando surgirem gargalos concretos de conflitos de merge entre times, ciclos de build incompativeis ou assets pesados que prejudiquem a esteira principal.
   Produtos externos ja existentes, como `NextRound` e `DevFolio`, permanecem como integracoes independentes conectadas por contrato de exportacao de perfil e competencias.

## Consequencias

Positivas:
Zero custo adicional de infraestrutura e ausencia de cold start de servidores gratuitos durante picos da lista de aprovados.
Deploy unificado, compartilhamento direto de tipos TypeScript e conformidade imediata com a ADR 0011.
Autonomia para cada frente iterar em sua propria pasta dentro do monorepo com contratos claros e menor atrito de integracao inicial.

Negativas:
A disciplina de separacao entre transporte HTTP e regra de negocio depende de revisao de codigo, padroes de PR e do AI Quality Gatekeeper, pois o Next.js nao impoe modulos estritos em tempo de compilacao como o NestJS.
O crescimento simultaneo de multiplos times no mesmo monorepo exige convencoes claras de pastas por dominio e revisao cruzada para evitar acoplamento indevido.
