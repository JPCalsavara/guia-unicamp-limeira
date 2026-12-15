# Planejamento Minimo: Contatos, Parcerias e Articulacao

Este documento aplica o template de planejamento minimo para a frente de **captacao de contatos, parcerias e articulacao externa**, consolidando as definicoes da reuniao de 11 de dezembro de 2026 com foco na primeira chamada em 14 de janeiro.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Contatos, Parcerias e Articulacao Externa
- **Nucleo responsavel:** Ecossistema e Conteudo com apoio de Marketing e Comunidade
- **Lider:** Joao Pedro Leite Calsavara, com alinhamento junto a Lorena no marketing e apoio de Nicolas e Hamlin na coleta de cursos
- **Labels no Kanban:** `time:parcerias`, `time:cursos` e `time:marketing`
- **Issues principais:** `#61`, `#62`, `#63`, com impacto direto em `#49`, `#43`, `#51` e `#54`
- **Release alvo:** Release 1 Lista de Aprovados ate 14 de janeiro e expansao na Release 2 Calourada

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Sem contatos ativos de CAs, organizacoes, veteranos e aprovados, o portal fica restrito a BSI, perde dados reais de moradia e nao alcança os calouros no dia da lista. |
| **Publico e valor entregue** | Aprovados recebem o guia certo para seu curso logo na chamada; organizacoes e CAs ganham visibilidade e centralizacao de links e grupos. |
| **Escopo minimo da Release 1** | Obter fluxo e codigos de curso com Dio, coletar dados e links de grupos dos 14 cursos da FT e FCA, alinhar dados publicos com coordenadores e mapear contatos iniciais de republicas. |
| **Fica para Release 2** | Negociacao comercial com imobiliarias condicionada a metricas de acesso, historico completo de legado das organizacoes no `#54` e parcerias de brindes e missoes no jogo `#51`. |
| **Parceiros e insumos externos** | Dio da De Ouro para fluxo de aprovados; CDI, LIA, LUP, CAs e Atleticas para dados e grupos; coordenadores Meira e Gisele; Liga de Republicas e pensionatos. |
| **Criterio de pronto e sucesso** | Codigos de curso e fluxo de contato definidos, maioria dos 14 cursos com dados e links validados, e lista inicial de republicas pronta antes de 14 de janeiro. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph Insumos["Insumos ja existentes"]
        IN1["Links de grupos no Manual do Bicho\nOtavio"]
        IN2["#61 Template de coleta de cursos\nDocs"]
    end

    subgraph R1["Release 1: Ate 14 de janeiro"]
        C1["Contato Dio e codigos de curso\nStatus: A fazer"]
        C2["Coleta CAs, Atleticas e 14 cursos\nStatus: Em andamento"]
        C3["Alinhamento Meira, Gisele e marca\nStatus: A fazer"]
        C4["Mapeamento inicial de republicas\nStatus: A fazer"]
    end

    subgraph Saidas["Desbloqueios em outras frentes"]
        OUT1["#49 Paginas dos 14 cursos e links\nFrontend"]
        OUT2["#62 Abordagem aos aprovados 14/01\nMarketing Lorena"]
        OUT3["#43 Moradias no mapa\nIntegracoes"]
        OUT4["#51 e #54 Missoes e legado ORGs\nJogo e Hub R2"]
    end

    IN1 --> C2
    IN2 --> C2
    C1 --> OUT2
    C2 --> OUT1
    C3 -. "Valida dados publicos e nome" .-> OUT1
    C4 -. "Enderecos e contatos" .-> OUT3
    C2 -. "Historia CDI, LIA, LUP e brindes" .-> OUT4
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| Contato com Dio da De Ouro | Joao Pedro | P | Nenhum | Mapear como identificam curso pelo codigo da lista e como fazem o contato inicial |
| Coleta de dados e grupos dos 14 cursos | Joao Pedro, Nicolas e Hamlin | G | `#61` e links do Otavio | Centralizar links ja existentes do Manual e abordar CAs e veteranos da FT e FCA |
| Alinhamento institucional com coordenadores | Joao Pedro | P | Nenhum | Conversar com Meira e Gisele sobre uso de dados publicos e restricao do nome Unicamp |
| Parcerias com republicas e pensionatos | Nicolas e Joao Pedro | M | Nenhum | Contatar Liga de Republicas e pensionatos para listar enderecos, faixas de valor e contatos |
| Alinhamento de divulgacao e imobiliarias | Joao Pedro e Lorena | P | Contato Dio e analytics | Definir abordagem de 14 de janeiro e adiar imobiliarias para apos coleta de acessos |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** garantir os contatos, os dados dos 14 cursos e o canal de chegada aos aprovados antes de 14 de janeiro.
2. **Corte de escopo:** na Release 1 entram codigos de curso com o Dio, dados e grupos com CAs e organizacoes, validacao com coordenadores e republicas; imobiliarias e legado completo das organizacoes ficam para a Release 2.
3. **Gargalo no Mermaid:** o ritmo de resposta dos CAs e veteranos da FCA trava o `#49`, e o retorno do Dio define o formato do disparo de 14 de janeiro no `#62`.
4. **Pedido para o grupo:** o Otavio precisa repassar a lista atual de grupos do Manual do Bicho, o time de dev precisa garantir os eventos de analytics para futura negociacao com imobiliarias, e a Lorena precisa alinhar a mensagem de abordagem aos aprovados.
