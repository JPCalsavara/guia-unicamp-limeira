# Planejamento Minimo: Marketing, Marca e Divulgacao

Este documento e a base de planejamento da frente **Marketing e Comunidade**, consolidando os pontos da reuniao de 11 de dezembro de 2026 para lancamento da marca e divulgacao na primeira chamada em 14 de janeiro.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Marca, Identidade Visual e Campanha de Lancamento
- **Nucleo responsavel:** Marketing e Comunidade
- **Lider:** Joao Pedro Leite Calsavara na coordenacao inicial, com apoio do time conforme definicao de voluntarios
- **Label no Kanban:** `time:marketing`
- **Issues principais:** `#62` e apoio a `#57`
- **Release alvo:** Release 1 Lista de Aprovados ate 14 de janeiro

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | Mesmo com o portal pronto, os aprovados da Comvest nao sabem que a ferramenta existe no momento de maior duvida logo apos a chamada. |
| **Publico e valor entregue** | Aprovados e vestibulandos recebem conteudos claros, salvaveis e uteis no Instagram e TikTok, sendo direcionados para a pagina exata do seu curso. |
| **Escopo minimo da Release 1** | Definir nome e identidade visual sem usar explicitamente a marca Unicamp, publicar aquecimento no `@guiaunicamplimeira` e preparar o kit de abordagem para 14 de janeiro. |
| **Fica para Release 2** | Reels e divulgacao do jogo isometrico `#51`, campanhas de engajamento para mural de escambo `#65` e fluxos de digest por e-mail `#57`. |
| **Parceiros e insumos externos** | Fluxo de contato e codigos de curso obtidos com Dio, links do portal multi-curso `#49`, revisao editorial `#42` e canais das organizacoes estudantis. |
| **Criterio de pronto e sucesso** | Identidade visual fechada, perfil ativo antes da lista e disparo coordenado para os aprovados em 14 de janeiro gerando trafego real no portal. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph Insumos["Depende de outras frentes"]
        IN1["Restricao legal do nome Unicamp\nAlinhamento marca"]
        IN2["Codigos de curso e fluxo Dio\nContatos"]
        IN3["#49 Portal pronto com 14 cursos\nFrontend"]
    end

    subgraph R1["Release 1: Ate 14 de janeiro"]
        C1["Definir nome comercial e identidade visual\nStatus: A fazer"]
        C2["Criar templates e conteudos de aquecimento\nStatus: A fazer"]
        C3["#62 Preparar abordagem dia da lista 14/01\nStatus: A fazer"]
    end

    subgraph R2["Release 2: Calourada"]
        OUT1["Reels do jogo isometrico e escambo\nDivulgacao R2"]
    end

    IN1 --> C1
    C1 --> C2
    IN2 --> C3
    IN3 --> C3
    C2 --> C3
    C3 -. "Base de audiencia" .-> OUT1
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| Definir nome publico e identidade visual do projeto | Joao Pedro | P | Alinhamento de marca | Validar nome sem uso explicito da marca Unicamp para nao travar monetizacao futura |
| Criar templates e primeiros conteudos salvaveis | Joao Pedro | M | Identidade visual | Publicar postagens de aquecimento sobre vida em Limeira, moradia e cursos |
| `#62` Estruturar acao do dia da lista em 14 de janeiro | Joao Pedro | M | Contato Dio e `#49` | Definir texto de boas vindas com link direto para o curso do aprovado |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** construir a identidade da iniciativa e garantir que todo aprovado de 14 de janeiro conheca e acesse o portal no primeiro dia.
2. **Corte de escopo:** na Release 1 focamos em nome, identidade visual, aquecimento e abordagem da primeira chamada; divulgacao do jogo e funcionalidades sociais ficam para a Release 2.
3. **Gargalo no Mermaid:** a definicao do nome sem a palavra Unicamp trava a criacao da identidade visual, e o portal `#49` precisa estar no ar antes do disparo.
4. **Pedido para o grupo:** validar o nome oficial da marca com o time e confirmar a data limite de entrega do portal para sincronizar a campanha.
