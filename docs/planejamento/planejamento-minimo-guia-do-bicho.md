# Planejamento Minimo: Guia do Bicho

Este documento e a base de planejamento da frente **Guia do Bicho**, consolidando os pontos definidos na reuniao de 11 de dezembro de 2026 para simplificacao editorial e integracao ao portal antes da primeira chamada em 14 de janeiro.

---

## 1. Identificacao do Projeto

- **Projeto ou subfrente:** Guia do Bicho e Manual de Sobrevivencia
- **Nucleo responsavel:** Ecossistema e Conteudo
- **Lider:** Otavio Marques Cruz, com revisao conjunta de Joao Pedro e Nicolas
- **Labels no Kanban:** `time:parcerias` e `time:cursos`
- **Issues principais:** `#58` e `#42`
- **Release alvo:** Release 1 Lista de Aprovados ate 14 de janeiro

---

## 2. Mini Canvas da Area

| Bloco | Definicao objetiva |
|---|---|
| **Dor ou problema real** | O calouro recebe excesso de informacao espalhada e o manual atual tem 63 paginas com trechos longos, duplicados com o portal e assuntos avancados demais para o primeiro dia. |
| **Publico e valor entregue** | Aprovados e bixos da FT e FCA ganham uma leitura leve, bem humorada e direta sobre os primeiros passos, sem sobrecarregar quem acabou de passar. |
| **Escopo minimo da Release 1** | Reduzir o manual para um nucleo enxuto com as paginas essenciais, manter o FT Dicionario, eliminar duplicidades com o portal e disponibilizar os links de grupos de carona e cursos. |
| **Fica para Release 2** | Conteudos aprofundados de semestres seguintes, expansoes satiricas extras e ligacao direta com missoes da calourada no jogo isometrico `#51`. |
| **Parceiros e insumos externos** | Manual original de 2013, repositorio atual em Markdown para HTML do Otavio, validacao editorial de veteranos e links de CAs e organizacoes. |
| **Criterio de pronto e sucesso** | Manual enxuto publicado e acoplado ao portal na `#58`, sem informacoes duplicadas com o guia principal e validado quanto a clareza na `#42`. |

---

## 3. Fluxo de Dependencias dos Cards

```mermaid
flowchart LR
    subgraph Insumos["Base atual"]
        IN1["Repositorio Markdown HTML\n63 paginas atuais"]
        IN2["#59 Kit Open Source e licenca\nPlataforma"]
    end

    subgraph R1["Release 1: Ate 14 de janeiro"]
        C1["Exportar links de grupos e carona\nStatus: Em andamento"]
        C2["Enxugar conteudo e cortar duplicidades\nStatus: A fazer"]
        C3["#58 Acoplar manual ao portal\nStatus: A fazer"]
        C4["#42 Revisao de tom e concisao\nStatus: A fazer"]
    end

    subgraph Saidas["Desbloqueios em outras frentes"]
        OUT1["Paginas de cursos e links no portal\nFrontend #49"]
        OUT2["Missoes da calourada no jogo\nJogos #51"]
    end

    IN1 --> C1
    IN1 --> C2
    IN2 --> C3
    C2 --> C3
    C3 --> C4
    C1 --> OUT1
    C3 -. "Base de texto e humor" .-> OUT2
```

---

## 4. Tabela de Cards e Bloqueios

| Card ou Acao | Responsavel | Esforco estimado | Depende de | Bloqueio atual e proximo passo |
|---|---|---|---|---|
| Exportar lista de grupos de carona, cursos e CDI | Otavio | P | Nenhum | Enviar os links ja reunidos no manual para o time de frontend e contatos |
| Enxugar manual de 63 paginas para nucleo essencial | Otavio, Joao Pedro e Nicolas | M | Nenhum | Separar o que e guia denso do site e o que e manual rapido e bem humorado |
| `#58` Acoplar manual no portal principal | Otavio e Integracoes | M | `#59` e corte editorial | Integrar renderizacao Markdown para HTML no monorepo |
| `#42` Revisao textual e validacao com bixos | Otavio e Nicolas | P | `#58` | Garantir leitura rapida no celular conforme ADR 0002 e ADR 0005 |

---

## 5. Roteiro de Apresentacao em 3 Minutos

1. **Objetivo em uma frase:** transformar o Manual do Bicho em uma leitura curta, bem humorada e pratica para os primeiros dias do calouro.
2. **Corte de escopo:** na Release 1 ficam apenas as paginas essenciais, o FT Dicionario e os links de grupos; conteudos longos ou de semestres futuros saem agora.
3. **Gargalo no Mermaid:** definir rapido a fronteira entre o que fica no Guia do Portal e o que fica no Manual do Bicho para nao haver retrabalho.
4. **Pedido para o grupo:** alinhar onde os links de grupos serao exibidos no site e validar o corte das paginas na proxima reuniao.
