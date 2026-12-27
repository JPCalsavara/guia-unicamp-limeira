# Fluxo Geral de Dependencias das Issues

Este diagrama consolida as issues abertas do projeto de `#42` ate `#67` e os novos cards alinhados na reuniao de 11 de dezembro de 2026, destacando o corte entre a Release 1 para a primeira chamada em 14 de janeiro e a Release 2 para a Semana da Calourada.

## 1. Grafo Geral de Dependencias

```mermaid
flowchart TD
    subgraph Done["Integrado em dev"]
        I67["#67 Telemetria e Analytics\nConcluida em dev"]
    end

    subgraph R1["Release 1: Lista de Aprovados em 14/01"]
        direction TB
        PAD["Novo: Padronizar Monorepo e PRs\nHitallo"]
        MRC["Novo: Marca sem nome Unicamp\nJoao Pedro"]
        DIO["Novo: Contato Dio e codigos 14/01\nJoao Pedro"]
        MAN["Novo: Enxugar Manual e exportar grupos\nOtavio, Joao Pedro e Nicolas"]
        REP["Novo: Republicas V0 e popup pesquisa\nNicolas, Joao Pedro e Hitallo"]

        I42["#42 Revisao de textos\nOtavio e Nicolas"]
        I48["#48 Metadados e Context Map\nHitallo"]
        I59["#59 Kit Open Source e Licencas\nHitallo e Joao Pedro"]
        I61["#61 Template e coleta de cursos\nJoao Pedro e Nicolas"]
        I63["#63 Alinhamento de parcerias\nJoao Pedro"]
        I62["#62 Campanha e disparo 14/01\nJoao Pedro"]

        I49["#49 Seletor FT/FCA e /cursos\nJoao Pedro e Nicolas"]
        I50["#50 Calendario por curso e .ics\nIntegracoes"]
        I58["#58 Acoplar Manual enxuto\nOtavio e Integracoes"]
        I43["#43 Mapa interativo de Limeira\nNicolas e Integracoes"]
    end

    subgraph R2["Release 2: Semana da Calourada"]
        direction TB
        I55["#55 RFCs de Arquitetura por Area\nDocumentacao"]
        I56["#56 Supabase, MER e Auth Unicamp\nHitallo e Otavio"]
        I54["#54 Hub Comunidade e Legado\nParcerias e Integracoes"]
        I52["#52 Calculadora de horas extras\nIntegracoes"]
        I53["#53 Perfil Unico NextRound e DevFolio\nParcerias e Integracoes"]
        I57["#57 Interesses e alertas por e-mail\nHitallo e Integracoes"]
        I64["#64 Upvote e ranking estilo Reddit\nIntegracoes"]
        I65["#65 Mural de escambo e desapego\nIntegracoes"]
        I51["#51 Jogo isometrico no monorepo\nMarcos e Marcelo"]
        MCP["Novo R2+: Fonte MCP e Chatbot\nHitallo"]
    end

    MRC --> I48
    MRC --> I62
    PAD --> I49
    PAD --> I51
    I48 --> I49
    I61 --> I49
    MAN -. "Links de grupos" .-> I49
    I49 --> I50
    I49 --> I58
    MAN --> I58
    I59 --> I58
    I63 --> I58
    I49 --> I43
    I63 --> I43
    REP --> I43
    I67 --> REP

    I49 -. "Divulgacao na lista" .-> I62
    DIO --> I62
    I42 -. "Qualidade editorial" .-> I62

    I48 --> I54
    I59 --> I54
    I55 --> I56
    I56 --> I57
    I54 --> I57
    I67 -. "Sinais de uso" .-> I57

    I49 --> I52
    I49 --> I53
    I52 --> I53
    I49 --> MCP

    I55 --> I64
    I54 --> I64
    I56 -. "Voto autenticado" .-> I64

    I56 --> I65
    I63 --> I51
    I43 -. "Pontos do campus" .-> I51
    I58 -. "Missoes da calourada" .-> I51
```

## 2. Caminhos Criticos por Release

| Trilho | Sequencia Critica | Objetivo do Marco |
|---|---|---|
| Release 1 Governanca | `Padronizar Monorepo + Marca -> #48 -> #49` | Estrutura de pastas e marca definidas antes da integracao |
| Release 1 Tecnico | `#49 -> #50 / #58 / #43` | Portal multi-curso FT e FCA pronto para a lista de 14 de janeiro |
| Release 1 Operacional | `#61 -> #49`, `Enxugar Manual -> #58` e `Republicas V0 -> #43` | Dados de cursos, links de grupos e moradias liberando o portal |
| Release 1 Lancamento | `Contato Dio + #42 + #49 -> #62` | Revisao editorial e abordagem aos aprovados em 14 de janeiro |
| Release 2 Plataforma | `#55 -> #56 -> #57 / #65` | Persistencia Unicamp para veteranos, alertas por e-mail e escambo seguro |
| Release 2 Carreira | `#49 -> #52 -> #53` | Calculo de horas e exportacao de curriculo e portfolio |
| Release 2 Imersivo | `Padronizar Monorepo + #63 + #43 + #58 -> #51` | Jogo isometrico da calourada dentro do monorepo conectado ao campus |
