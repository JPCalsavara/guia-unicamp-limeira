# Plano de Times e Cronograma ate a Lista de Aprovados

Este documento define a operacao dos times, o corte de entregas por release e o cronograma semanal ate a divulgacao da lista de aprovados da Unicamp.

---

## 1. Corte de Releases

- **Release 1 na Lista de Aprovados:** portal pronto para receber bixos de todos os cursos da FT e FCA com `#48`, `#59`, `#49`, `#50`, `#58`, `#43`, `#42`, coleta de cursos `#61`, campanha de marketing `#62` e alinhamento de parcerias `#63`.
- **Release 2 na Semana da Calourada e Pos-Matricula:** jogo isometrico `#51`, autenticacao Unicamp `#56`, personalizacao e digest por e-mail `#57`, calculadora de horas `#52`, NextRound e DevFolio `#53`, e Hub Comunidade `#54`.

---

## 2. Estrutura Operacional em 3 Nucleos e 6 Subfrentes

Para evitar sobrecarga de gestao durante o periodo de provas e ferias, os 5 assuntos do Kanban sao conduzidos por 3 nucleos divididos em 6 subfrentes com 1 lider por subfrente.

### Nucleo 1: Produto e Engenharia
- **Subfrente Integracoes e Plataforma:** label `time:integracoes`, responsavel na Release 1 por `#48`, `#59`, `#49`, `#50`, `#58` e `#43`, e na Release 2 por `#52`, `#53`, `#54`, `#56`, `#57`, `#64` e `#65`.
- **Subfrente Games:** label `time:jogo`, responsavel pelo jogo isometrico da calourada na `#51` em repositorio satelite conectado ao portal.

### Nucleo 2: Ecossistema e Conteudo
- **Subfrente Guia do Bixo e Parcerias:** label `time:parcerias`, responsavel na Release 1 por `#63`, alinhamento de licencas com `otbox/manual-do-bixo-ultimate`, `MarceloSantosBMDev/SerrinhaGame`, `NextRound`, `DevFolio`, apoio ao `#58` e validacao de locais do mapa `#43`. Na Release 2, mapeia entidades, historico de gestoes, produtos da comunidade e hall da fama para `#54`.
- **Subfrente Cursos FT e FCA:** label `time:cursos`, responsavel por `#61` e `#42`, contatando CAs e veteranos dos 14 cursos da FT e FCA com o template em `docs/planejamento/template-coleta-curso.md`.

### Nucleo 3: Marketing e Comunidade
- **Subfrente Marca e Identidade:** criacao da marca `@guiaunicamplimeira`, identidade visual e templates de comunicacao.
- **Subfrente Divulgacao e Comunidade:** label `time:marketing`, responsavel por `#62`, carrosseis salvaveis de aquecimento, disparo nos grupos de aprovados no dia da lista e Reels do jogo isometrico na Release 2.

---

## 3. Checklist de Cursos de Limeira

- **FT:** BSI, TADS, Engenharia Ambiental, Engenharia de Telecomunicacoes e Engenharia de Transportes.
- **FCA:** Administracao, Administracao Publica, Ciencias do Esporte, Engenharia de Manufatura, Engenharia de Producao, Gestao de Agronegocio, Gestao de Comercio Internacional, Gestao de Politicas Publicas e Nutricao.

---

## 4. Ritual e Cronograma Sugerido

- **Ritual semanal:** reuniao objetiva de 15 minutos entre os 3 lideres filtrando o Kanban por `release:1-aprovados`.
- **Semanas 1 e 2:** fechamento dos lideres, execucao de `#48` e `#59`, envio do template de coleta `#61` e contato de licencas `#63`.
- **Semanas 3 a 5:** recebimento dos dados dos cursos FT e FCA, implementacao de `#49`, `#50`, `#58` e `#43`, e lancamento dos primeiros conteudos no `@guiaunicamplimeira`.
- **Semanas 6 e 7:** revisao textual `#42`, testes mobile conforme ADR 0002, validacao com veteranos e preparacao do kit do dia da lista.
- **Semana 8 em diante:** publicacao da Release 1 na lista da Comvest e sprint dedicado a Release 2 para a semana da calourada.
