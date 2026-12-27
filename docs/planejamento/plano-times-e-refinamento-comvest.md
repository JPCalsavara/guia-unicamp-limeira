# Plano de Times e Cronograma ate a Lista de Aprovados

Este documento define a operacao dos times, o corte de entregas por release, as liderancas definidas na reuniao de 11 de dezembro de 2026 e o cronograma ate a primeira chamada da Unicamp em 14 de janeiro.

---

## 1. Corte de Releases

- **Release 1 na Lista de Aprovados em 14 de janeiro:** portal pronto para receber bixos de todos os 14 cursos da FT e FCA sem exigir login, com `#48` incluindo definicao de marca sem uso explicito de Unicamp, `#59`, padronizacao do monorepo, `#49`, `#50`, `#58` apos enxugamento do Manual do Bicho e extracao de links de grupos, `#43` com V0 de republicas e popup de interesse, `#42`, coleta de cursos `#61`, contato com Dio e abordagem de aprovados `#62`, e alinhamento de parcerias `#63`.
- **Release 2 na Semana da Calourada e Pos-Matricula:** jogo isometrico `#51` no monorepo, autenticacao Unicamp por codigo no e-mail institucional para veteranos `#56`, personalizacao e alertas por e-mail `#57` adiando WhatsApp, calculadora de horas `#52`, NextRound e DevFolio `#53`, Hub Comunidade `#54`, upvote `#64`, escambo `#65` e integracao futura com MCP e Chatbot.

---

## 2. Estrutura Operacional em 3 Nucleos e Frentes Ativas

Para evitar sobrecarga de gestao durante o periodo de ferias, as entregas sao conduzidas por 3 nucleos divididos em frentes com lideres definidos. Consulte tambem os planejamentos minimos individuais em `docs/planejamento/`.

### Nucleo 1: Produto e Engenharia
- **Plataforma, Arquitetura e Padroes:** liderada por Hitallo Azevedo com apoio de Otavio e Joao Pedro; label `time:integracoes`. Responsavel por padronizar o monorepo, fluxos de PR, CIT e SDD, `#48`, `#59`, `#67`, e na Release 2 por `#55`, `#56` e `#57`.
- **Portal Multi-curso, Mapa e Calendario:** liderada por Joao Pedro Leite Calsavara e Nicolas Rafael Marcondes Luz Vieira, conhecido como Hamlin; labels `time:integracoes` e `time:cursos`. Responsavel na Release 1 por `#49`, `#50` e `#43`, e na Release 2 por `#52`, `#53`, `#64` e `#65`.
- **Jogos:** liderada por Marcos Almeida e Marcelo Dos Santos Da Boa Morte; label `time:jogo`. Responsavel pelo jogo isometrico da calourada `#51` dentro do monorepo, com reuniao de alinhamento, definicao de engine, sprites e missoes das organizacoes.

### Nucleo 2: Ecossistema e Conteudo
- **Guia do Bicho:** liderada por Otavio Marques Cruz com revisao de Joao Pedro e Nicolas; labels `time:parcerias` e `time:cursos`. Responsavel por enxugar o manual de 63 para cerca de 15 paginas essenciais, exportar links de grupos e executar `#58` e `#42`.
- **Contatos, Cursos e Parcerias:** liderada por Joao Pedro Leite Calsavara com apoio de Nicolas na coleta de cursos e republicas; labels `time:parcerias` e `time:cursos`. Responsavel por `#61`, `#63`, contato com Dio da De Ouro para codigos de curso, alinhamento com coordenadores Meira e Gisele, organizacoes CDI, LIA e LUP, e mapeamento inicial de republicas.

### Nucleo 3: Marketing e Comunidade
- **Marca e Divulgacao:** liderada inicialmente por Joao Pedro Leite Calsavara; label `time:marketing`. Responsavel por definir o nome comercial sem uso explicito da marca Unicamp, identidade visual, campanha `#62` e abordagem aos aprovados em 14 de janeiro.

---

## 3. Checklist de Cursos de Limeira

- **FT:** BSI, TADS, Engenharia Ambiental, Engenharia de Telecomunicacoes e Engenharia de Transportes.
- **FCA:** Administracao, Administracao Publica, Ciencias do Esporte, Engenharia de Manufatura, Engenharia de Producao, Gestao de Agronegocio, Gestao de Comercio Internacional, Gestao de Politicas Publicas e Nutricao.

---

## 4. Ritual e Cronograma Sugerido

- **Ritual semanal:** reuniao objetiva com apresentacao de 3 minutos por frente usando o template em `docs/planejamento/template-planejamento-minimo.md`.
- **Etapa 1 ate a proxima reuniao:** apresentacao dos planejamentos minimos de cada frente, proposta de estrutura do monorepo e PRs pelo Hitallo, contato com Dio pelo Joao Pedro, e reuniao de alinhamento do time de jogos pelo Marcos.
- **Etapa 2 preparacao da base:** definicao da marca sem nome Unicamp, execucao de `#48` e `#59`, enxugamento do Manual do Bicho e exportacao de links pelo Otavio, e coleta dos 14 cursos `#61`.
- **Etapa 3 construcao da Release 1:** implementacao de `#49`, `#50`, `#58` e `#43` com V0 de republicas e popup de interesse, alem da preparacao da campanha `#62`.
- **Etapa 4 lancamento em 14 de janeiro:** revisao textual `#42`, testes mobile conforme ADR 0002, validacao final e abordagem aos aprovados na primeira chamada, seguindo depois para a Release 2 na semana da calourada.
