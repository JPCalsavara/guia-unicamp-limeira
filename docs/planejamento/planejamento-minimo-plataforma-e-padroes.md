# Planejamento Minimo: Plataforma, Arquitetura e Padroes

Este documento e a base de planejamento da frente **Plataforma e Padroes de Repositorio**, consolidando as decisoes tecnicas da reuniao de 11 de dezembro de 2026 para organizar o trabalho paralelo entre os times.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Arquitetura Tecnica, Padroes de Repositorio e Persistencia
- **Nucleo responsavel:** Produto e Engenharia
- **Lider:** Hitallo Azevedo, com apoio de Otavio e Joao Pedro
- **Label no Kanban:** `time:integracoes`
- **Issues principais:** `#48`, `#59`, `#55`, `#56` e `#67`
- **Release alvo:** Padroes e base na Release 1; autenticacao e persistencia na Release 2

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Varios times entrando no projeto ao mesmo tempo sem padrao de pastas, PRs e licenca gera conflitos de merge, retrabalho e risco de seguranca em dados futuros. |
| **Publico e valor entregue** | Desenvolvedores colaboram sem atrito no monorepo; o portal ganha telemetria confiavel e base segura para autenticacao de veteranos na Release 2. |
| **Escopo minimo da Release 1** | Estruturar monorepo por dominio, documentar padroes de PR e fluxos, validar analytics e eventos de pesquisa de interesse, e preparar base amigavel para indexacao e MCP. |
| **Fica para Release 2** | Autenticacao restrita a e-mails da Unicamp com validacao de codigo, modelagem de banco de dados no Supabase `#56`, alertas por e-mail e controle de acesso por perfil. |
| **Parceiros e insumos externos** | Definicoes de dominio das ADRs 0010, 0011 e 0012, regras de dados publicos da Unicamp e eventual analise do GDE open source apenas como referencia tecnica. |
| **Criterio de pronto e sucesso** | Repositorio padronizado com guia claro de contribuicao, zero conflitos estruturais entre frentes e analytics medindo acessos e interesse em moradia. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph R1["Release 1: Base e Governanca"]
        C1["Definir estrutura monorepo e pastas\nStatus: Em andamento"]
        C2["Documentar padroes PR, CIT e SDD\nStatus: A fazer"]
        C3["#59 Kit Open Source e licenca\nStatus: A fazer"]
        C4["#67 Analytics e popup de interesse\nStatus: Concluido em dev"]
    end

    subgraph R2["Release 2: Dados e Autenticacao"]
        C5["#55 RFCs de arquitetura e MER\nStatus: A fazer"]
        C6["#56 Auth @unicamp e Supabase\nStatus: Planejado"]
    end

    subgraph Saidas["Desbloqueios em outras frentes"]
        OUT1["Todas as frentes codam sem conflito\nFrontend, Manual e Jogos"]
        OUT2["Dados de acesso para imobiliarias\nParcerias"]
        OUT3["Alertas, escambo e upvote\nRelease 2"]
    end

    C1 --> C2
    C2 --> OUT1
    C3 --> OUT1
    C4 --> OUT2
    C5 --> C6
    C6 --> OUT3
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| Padronizar monorepo, pastas por frente e guia de PR | Hitallo Azevedo | M | Nenhum | Apresentar proposta formal de estrutura, fluxos, skills e uso de CIT e SDD |
| `#59` Configurar repositorio como open source e LICENSE | Hitallo e Joao Pedro | P | Nenhum | Definir licenca adequada e guia de contribuicao publica |
| Validar coleta de volume e popup de pesquisa de moradia | Hitallo | P | `#67` | Garantir metricas de interesse antes de qualquer abordagem comercial |
| `#55` e `#56` Definir MER e autenticacao com e-mail Unicamp | Hitallo e Otavio | G | Escopo R2 | Projetar validacao por codigo no e-mail institucional sem depender da DAC |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** dar estrutura, seguranca e padrao de codigo para que todas as frentes entreguem rapido no mesmo monorepo sem quebrar o projeto.
2. **Corte de escopo:** na Release 1 focamos em organizacao do repositorio, padroes de PR e analytics; banco de dados e login institucional ficam para a Release 2.
3. **Gargalo no Mermaid:** fechar os padroes de pasta e PR logo no inicio para nao travar as entregas de Frontend, Manual e Jogos.
4. **Pedido para o grupo:** aprovar a estrutura de pastas por dominio e alinhar com o time de Jogos onde o codigo do jogo vai morar no monorepo.
