# Template de Planejamento Minimo por Projeto

Este documento padroniza o planejamento minimo de cada projeto ou subfrente para apresentacao rapida em reuniao. A meta e alinhar escopo, dependencias entre areas e bloqueios em no maximo 5 minutos por frente, mantendo a concisao definida na ADR 0005 e a padronizacao textual da ADR 0001.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Nome da iniciativa
- **Nucleo responsavel:** Produto e Engenharia, Ecossistema e Conteudo ou Marketing e Comunidade
- **Lider:** Nome do responsavel
- **Label no Kanban:** Exemplo: `time:integracoes`
- **Issues principais:** Exemplo: `#49`, `#50`
- **Release alvo:** Release 1 Lista de Aprovados ou Release 2 Calourada

---

## 2. Mini Canvas da Area

Use esta matriz enxuta no lugar de um Business Model Canvas completo. O objetivo e responder apenas ao que destrava execucao, alinhamento entre times e entrega de valor real ao estudante.

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Qual dificuldade concreta do bixo ou veterano este projeto resolve. |
| **Publico e valor entregue** | Quem usa e qual ganho pratico essa pessoa tem logo no primeiro acesso. |
| **Escopo minimo da Release 1** | O menor conjunto de entregas funcionais para o dia da lista de aprovados. |
| **Fica para Release 2** | O que foi cortado de proposito agora para nao atrasar a primeira entrega. |
| **Parceiros e insumos externos** | Dados, licencas, contatos ou aprovacoes que dependem de terceiros. |
| **Criterio de pronto e sucesso** | Como validamos que funcionou e qual sinal de uso ou entrega medimos. |

---

## 3. Fluxo de Dependencias dos Cards

Mapeie apenas os cards criticos da frente e suas conexoes com outras areas. Prefira um grafo horizontal simples com no maximo 7 a 10 nos para facilitar a leitura em tela compartilhada.

```mermaid
flowchart LR
    subgraph Entradas["Depende de outras areas"]
        IN1["#00 Insumo ou card externo\nArea origem"]
    end

    subgraph R1["Release 1: Minimo viavel"]
        C1["#01 Card base\nStatus: Em andamento"]
        C2["#02 Card principal\nStatus: A fazer"]
    end

    subgraph R2["Release 2 ou Saidas"]
        C3["#03 Evolucao futura\nStatus: Planejado"]
        OUT1["#04 Desbloqueia outra area\nArea destino"]
    end

    IN1 --> C1
    C1 --> C2
    C2 --> C3
    C2 -. "Entrega dados ou contrato" .-> OUT1
```

Regras para manter o diagrama legivel na reuniao:
1. Use setas continuas para bloqueios obrigatorios, onde um card nao comeca sem o outro.
2. Use setas pontilhadas para integracoes desejaveis ou dados que enriquecem outra frente.
3. Indique o status atual dentro do proprio card: A fazer, Em andamento, Bloqueado ou Concluido.

---

## 4. Tabela de Cards e Bloqueios

| Issue ou Card | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| `#01` Exemplo de card base | Nome | P, M ou G | `#00` | Nenhum bloqueio; concluir ate sexta |
| `#02` Exemplo de card principal | Nome | P, M ou G | `#01` | Aguardando dados de curso; cobrar lider |

---

## 5. Roteiro de Apresentacao em 3 Minutos

Para a reuniao nao virar discussao tecnica longa, cada lider apresenta nesta ordem:
1. **Objetivo em uma frase:** o que este projeto entrega para o calouro.
2. **Corte de escopo:** o que entra na Release 1 e o que fica para depois.
3. **Gargalo no Mermaid:** qual seta ou dependencia pode atrasar a entrega.
4. **Pedido para o grupo:** qual decisao, dado ou ajuda de outra area precisa sair da reuniao hoje.
