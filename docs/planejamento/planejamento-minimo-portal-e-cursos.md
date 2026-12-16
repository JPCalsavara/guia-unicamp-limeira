# Planejamento Minimo: Portal Multi-curso e Calendario

Este documento e a base de planejamento da frente **Portal Multi-curso, Mapa e Calendario**, consolidando o corte da Release 1 para 14 de janeiro a partir da reuniao de 11 de dezembro de 2026.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Frontend do Portal, 14 Cursos, Mapa e Calendario
- **Nucleo responsavel:** Produto e Engenharia
- **Lideres:** Joao Pedro Leite Calsavara e Nicolas Rafael Marcondes Luz Vieira, conhecido como Hamlin
- **Labels no Kanban:** `time:integracoes` e `time:cursos`
- **Issues principais:** `#49`, `#50`, `#43`, e expansao em `#52`, `#53`, `#64` e `#65`
- **Release alvo:** Release 1 Lista de Aprovados ate 14 de janeiro

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Hoje o portal so exibe conteudo filtrado para BSI, sem orientacao para os outros 13 cursos da FT e FCA, sem mapa de Limeira e sem calendario pratico. |
| **Publico e valor entregue** | Qualquer calouro da FT ou FCA entra sem precisar de login, escolhe seu curso e encontra regras, links de grupos, locais essenciais e datas importantes. |
| **Escopo minimo da Release 1** | Seletor global FT e FCA com paginas para os 14 cursos `#49`, calendario por curso e `.ics` `#50`, mapa inicial de Limeira `#43` e links de grupos e organizacoes. |
| **Fica para Release 2** | Identidade visual customizada por curso, calculadora de horas `#52`, integracao NextRound e DevFolio `#53`, sistema de upvote `#64` e mural de escambo `#65`. |
| **Parceiros e insumos externos** | Dados e dicas coletados na `#61`, links de grupos do Manual do Bicho, API de mapas e padroes do monorepo. |
| **Criterio de pronto e sucesso** | Portal funcionando em mobile conforme ADR 0002 com os 14 cursos publicados, links ativos e calendario pronto antes da lista de 14 de janeiro. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph Insumos["Depende de outras frentes"]
        IN1["Dados dos 14 cursos e grupos\nContatos #61"]
        IN2["Padroes de pasta e PR\nPlataforma"]
        IN3["Enderecos de republicas\nParcerias"]
    end

    subgraph R1["Release 1: Ate 14 de janeiro"]
        C1["#49 Seletor FT/FCA e paginas de cursos\nStatus: A fazer"]
        C2["Inserir links de grupos e carona\nStatus: A fazer"]
        C3["#50 Calendario por curso e .ics\nStatus: A fazer"]
        C4["#43 Mapa de locais, circular e moradia V0\nStatus: A fazer"]
    end

    subgraph R2["Release 2: Pos-matricula"]
        OUT1["#52 e #53 Horas, NextRound e DevFolio\nCarreira"]
        OUT2["#64 e #65 Upvote e Escambo\nComunidade"]
    end

    IN1 --> C1
    IN2 --> C1
    IN1 --> C2
    C1 --> C3
    C1 --> C4
    IN3 -. "Pontos iniciais de republicas" .-> C4
    C1 --> OUT1
    C1 -. "Base de cursos para comunidade" .-> OUT2
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| `#49` Seletor FT e FCA com paginas dos 14 cursos | Joao Pedro e Nicolas Hamlin | G | Dados da `#61` e padrao repo | Definir schema unico de curso para renderizar todas as paginas sem duplicar codigo |
| Adicionar links de grupos de carona e organizacoes | Joao Pedro | P | Lista do Otavio | Receber links do Manual do Bicho e publicar em area visivel para bixos |
| `#50` Calendario por curso e exportacao `.ics` | Time Integracoes | M | `#49` | Gerar eventos basicos da calourada e matricula; Moodle ICS completo fica como evolucao |
| `#43` Mapa interativo V0 com locais e circular | Nicolas e Integracoes | G | `#49` | Mapear FT, FCA, RU, mercados, farmacias e rota do circular; avaliar Google Maps API |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** adaptar o portal atual de BSI para atender todos os 14 cursos da FT e FCA ate 14 de janeiro sem exigir cadastro do calouro.
2. **Corte de escopo:** na Release 1 entregamos seletor de cursos, links de grupos, calendario basico e mapa V0; ferramentas de carreira, upvote e escambo ficam para a Release 2.
3. **Gargalo no Mermaid:** o `#49` e a peca central que destrava calendario e mapa, e depende da chegada dos dados dos cursos na `#61`.
4. **Pedido para o grupo:** priorizar a entrega dos dados dos cursos e links de grupos, e fechar a estrutura de pastas com a Plataforma para comecar o `#49`.
