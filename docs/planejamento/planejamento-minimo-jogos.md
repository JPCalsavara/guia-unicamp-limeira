# Planejamento Minimo: Projeto de Jogos

Este documento e a base de planejamento da frente **Jogos**, consolidando as ideias da reuniao de 11 de dezembro de 2026 para alinhamento tecnico, formacao da equipe e definicao do MVP.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Jogo Isometrico da Faculdade e Calourada
- **Nucleo responsavel:** Produto e Engenharia
- **Lideres:** Marcos Almeida e Marcelo Dos Santos Da Boa Morte
- **Label no Kanban:** `time:jogo`
- **Issues principais:** `#51`
- **Release alvo:** Release 2 Semana da Calourada, com planejamento e prototipo definidos ja nas proximas semanas

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Calouros chegam sem conhecer o campus nem entender o papel das organizacoes estudantis como CDI, LIA, LUP e CAs. |
| **Publico e valor entregue** | Bixos exploram a faculdade de forma ludica no estilo Habbo Hotel, aprendem a historia das organizacoes e interagem com veteranos e quizzes. |
| **Escopo minimo da Release 1** | Reunião de alinhamento do time de jogos, definicao de engine, arquitetura de integracao com o portal, fluxo de sprites e prototipo navegavel inicial. |
| **Fica para Release 2** | Lancamento completo na semana da calourada com missoes das organizacoes, puzzles de disciplinas, sistema de medalhas e brindes com parceiros. |
| **Parceiros e insumos externos** | Pontos do mapa `#43`, texto e humor do Manual `#58`, organizacoes estudantis como CDI, LIA e LUP para autorizacao e brindes, e padronizacao do monorepo. |
| **Criterio de pronto e sucesso** | Equipe alinhada, requisitos tecnicos fechados e prototipo jogavel com pelo menos uma area do campus e uma missao de demonstracao. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph Insumos["Definicoes de base"]
        IN1["Padrao do monorepo e rotas\nPlataforma"]
        IN2["#43 Pontos do campus\nMapa"]
        IN3["#63 e #58 Dados de ORGs e calourada\nParcerias e Manual"]
    end

    subgraph MVP["Planejamento e MVP Jogos"]
        C1["Reuniao de alinhamento e equipe\nStatus: A fazer"]
        C2["Definir engine, requisitos e sprites\nStatus: A fazer"]
        C3["Mapa isometrico base da FT\nStatus: Planejado"]
        C4["Missoes de ORGs e quizzes iniciais\nStatus: Planejado"]
    end

    subgraph R2["Evolucao Release 2"]
        OUT1["#51 Lancamento na calourada\nBrindes e medalhas"]
    end

    IN1 --> C2
    C1 --> C2
    C2 --> C3
    IN2 -. "Referencias do campus" .-> C3
    IN3 -. "Historia CDI, LIA, LUP" .-> C4
    C3 --> C4
    C4 --> OUT1
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| Agendar reuniao de alinhamento do time de jogos | Marcos Almeida | P | Nenhum | Marcar encontro com membros interessados para fechar visao e papeis |
| Mapear requisitos tecnicos, engine e ambiente | Marcos e Marcelo | M | Reuniao e padrao do repo | Decidir stack do jogo e como sera conectado ao portal principal |
| Definir etapas de criacao de sprites e cenario | Marcos e Marcelo | M | Requisitos tecnicos | Listar sprites minimos da FT para nao travar o desenvolvimento |
| Desenhar missoes das organizacoes e quizzes | Marcelo | M | Dados de CDI, LIA e LUP | Criar roteiro de uma missao principal e quizzes curtos de calourada |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** apresentar a faculdade e as organizacoes estudantis aos bixos por meio de um jogo isometrico interativo com missoes e quizzes.
2. **Corte de escopo:** agora o foco e fechar equipe, engine, sprites e um mapa base jogavel; puzzles por disciplina e brindes com organizacoes entram na Release 2.
3. **Gargalo no Mermaid:** definir se o jogo roda dentro da pasta do monorepo ou em subdominio integrado, e conseguir arte e sprites no ritmo certo.
4. **Pedido para o grupo:** confirmar quem entra no time de jogos, alinhar integracao tecnica com o Hitallo e receber historia e contatos das organizacoes com o Joao Pedro.
