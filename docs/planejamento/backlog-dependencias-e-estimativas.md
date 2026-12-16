# Backlog, Fluxo de Dependencias e Estimativas

Este documento consolida as issues do Kanban e os novos cards definidos na reuniao de 11 de dezembro de 2026, organizados por epico, com dependencias, complexidade e estimativa de esforco liquido.

---

## 1. Diagrama de Dependencias

```mermaid
flowchart TD
    PAD["Novo: Padronizar Monorepo e PRs | Baixa | 4h-6h"]
    MRC["Novo: Marca sem nome Unicamp | Baixa | 2h-3h"]
    I48["#48 Metadados e CONTEXT-MAP | Baixa | 2h-3h"]
    I59["#59 Kit Open Source e LICENSE | Baixa | 2h-4h"]
    I55["#55 RFC Arquitetura e MER | Especificada"]

    DIO["Novo: Contato Dio e codigos de curso | Baixa | 4h-6h"]
    MAN["Novo: Enxugar Manual e exportar grupos | Media | 6h-8h"]
    REP["Novo: Republicas V0 e popup pesquisa | Media | 4h-6h"]

    I42["#42 Revisao de textos e validacoes"]
    I49["#49 Seletor global FT/FCA e /cursos | Media | 6h-10h"]
    I56["#56 Supabase, MER e Auth Unicamp | Alta | 12h-18h"]
    I58["#58 Acoplar manual-do-bixo-ultimate | Media | 6h-10h"]

    I50["#50 Calendario por curso e .ics | Media | 6h-8h"]
    I52["#52 Calculadora de horas extras | Media | 8h-12h"]
    I43["#43 Mapa interativo de Limeira | Alta | 10h-16h"]
    I54["#54 Hub Comunidade e Legado | Media | 8h-12h"]
    I57["#57 Interesses, recomendacao e Resend | Alta | 12h-18h"]
    MCP["Novo R2+: Fonte MCP e Chatbot | Media | 8h-12h"]

    I53["#53 Perfil Unico -> NextRound + DevFolio | Media | 6h-10h"]
    I51["#51 Jogo isometrico base SerrinhaGame | Alta | 20h-35h"]

    PAD --> I49
    PAD --> I51
    MRC --> I48
    I48 --> I49
    I48 --> I54
    I59 --> I54
    I59 --> I58

    MAN --> I58
    MAN -. "Links de grupos" .-> I49
    DIO -. "Codigos para 14/01" .-> I49

    I55 --> I56
    I49 --> I50
    I49 --> I52
    I49 --> I58
    I49 --> I43
    REP --> I43

    I56 --> I57
    I54 --> I57
    I49 --> I53
    I52 --> I53
    I49 --> MCP

    I43 -. "Opcional: pontos do campus" .-> I51
    I58 -. "Conteudo das missoes" .-> I51
```

---

## 2. Backlog Detalhado por Epico

### Epico #60: Plataforma, Auth Unicamp, Recomendacao e Open Source
| Issue ou Card | Tarefa | Complexidade | Esforco Liquido | Depende de |
|---|---|---|---|---|
| **Novo R1** | Padronizar monorepo por pastas, regras de PR, CIT e SDD | Baixa | 4h a 6h | Nenhuma |
| **Novo R1** | Definir nome comercial e identidade visual sem uso explicito de Unicamp | Baixa | 2h a 3h | Nenhuma |
| **#48** | Atualizar metadados e `CONTEXT-MAP.md` refletindo a nova marca publica | Baixa | 2h a 3h | Definicao de marca |
| **#59** | Kit Open Source com `LICENSE`, `CONTENT-LICENSE.md`, `CONTRIBUTING.md` e `.env.example` | Baixa | 2h a 4h | Nenhuma |
| **#55** | RFC de arquitetura Supabase, Auth Unicamp, Recomendacao, Manual do Bixo e Open Source | Alta | Especificada | Nenhuma |
| **#56** | Configurar Supabase, MER e Auth com validacao por codigo no e-mail Unicamp apenas para veteranos, zero login para calouros | Alta | 12h a 18h | #55 |
| **#57** | UI de interesses, registro de interacoes, recomendacao e alertas semanais por e-mail com Resend, adiando WhatsApp | Alta | 12h a 18h | #56, #54 |
| **Novo R2+** | Estruturar site como fonte da verdade amigavel para MCP e Chatbot | Media | 8h a 12h | #49 |
| **#42** | Revisar textos com acentuacao e cedilha e validar mural, estagio e videos | Baixa | 2h a 3h | Nenhuma |

Subtotal do Epico #60: 44h a 67h.

### Epico #44: Dominio Academico e Cursos para FT e FCA
| Issue ou Card | Tarefa | Complexidade | Esforco Liquido | Depende de |
|---|---|---|---|---|
| **Novo R1** | Enxugar Manual do Bicho de 63 para cerca de 15 paginas essenciais e exportar links de grupos | Media | 6h a 8h | Nenhuma |
| **Novo R1** | Contatar Dio da De Ouro para obter codigos de curso e fluxo de abordagem aos aprovados em 14/01 | Baixa | 4h a 6h | Nenhuma |
| **#49** | Seletor global de curso e campus no `PreferencesProvider`, rotas `/cursos/[slug]` e links de grupos | Media | 6h a 10h | #48, Padrao monorepo |
| **#50** | Calendario academico interativo filtravel por curso e campus com exportacao `.ics` | Media | 6h a 8h | #49 |
| **#58** | Acoplar `otbox/manual-do-bixo-ultimate` enxuto em `/calouros` | Media | 6h a 10h | #49, #59, Enxugamento |

Subtotal do Epico #44: 28h a 42h.

### Epico #45: Dominio Campus e Cidade
| Issue ou Card | Tarefa | Complexidade | Esforco Liquido | Depende de |
|---|---|---|---|---|
| **Novo R1** | Mapear contatos iniciais de republicas e pensionatos e publicar popup de pesquisa de interesse em imobiliaria | Media | 4h a 6h | #67 |
| **#43** | Mapa interativo de Limeira com camadas de restaurantes, moradia V0, campi e transporte circular | Alta | 10h a 16h | #49, Mapeamento republicas |
| **#51** | Jogo 2D isometrico da calourada dentro do monorepo adaptado de `MarceloSantosBMDev/SerrinhaGame` com missoes de ORGs e D-pad mobile | Alta | 20h a 35h | Padrao monorepo, #58, #43 |

Subtotal do Epico #45: 34h a 57h.

### Epico #46: Dominio Carreira e Ferramentas
| Issue | Tarefa | Complexidade | Esforco Liquido | Depende de |
|---|---|---|---|---|
| **#52** | Calculadora client-side de horas extracurriculares, extensao e estagio | Media | 8h a 12h | #49 |
| **#53** | Perfil Unico de Carreira gerando CV via NextRound e Portfolio via DevFolio | Media | 6h a 10h | #49, #52 |

Subtotal do Epico #46: 14h a 22h.

### Epico #47: Dominio Comunidade e Legado
| Issue | Tarefa | Complexidade | Esforco Liquido | Depende de |
|---|---|---|---|---|
| **#54** | Hub `/comunidade` com Open Source, Hall da Fama, Historico de Gestoes e Produtos | Media | 8h a 12h | #48, #59 |

Subtotal do Epico #47: 8h a 12h.

---

## 3. Resumo de Prazo Total e Caminho Critico

- **Esforco total estimado incluindo os novos cards:** 128h a 200h liquidas no ciclo completo de R1 e R2.
- **Caminho critico da Release 1 ate 14 de janeiro:** Padronizacao monorepo e Marca -> `#48` -> `#49` -> `#50` / `#58` / `#43` -> Abordagem em 14/01 (`#62`), em paralelo com enxugamento do Manual, coleta dos 14 cursos `#61` e contato com Dio.
- **Prazo projetado:** entregas divididas em paralelo pelos 3 nucleos com foco total no corte de 14 de janeiro antes de iniciar os itens da Release 2.
