# Fluxo Geral de Dependencias das Issues

Este diagrama consolida todas as issues abertas do projeto, de `#42` ate `#67`, incluindo frentes tecnicas, operacionais e de marketing, destacando o corte entre a Release 1 para a Lista de Aprovados e a Release 2 para a Semana da Calourada.

## 1. Grafo Geral de Dependencias

```mermaid
flowchart TD
    subgraph Done["Integrado em dev"]
        I67["#67 Telemetria e Analytics\nConcluida em dev"]
    end

    subgraph R1["Release 1: Lista de Aprovados"]
        direction TB
        I42["#42 Revisao de textos\nTime: cursos"]
        I48["#48 Metadados e Context Map\nTime: integracoes"]
        I59["#59 Kit Open Source e Licencas\nTime: integracoes"]
        I61["#61 Template e coleta de cursos\nTime: cursos"]
        I63["#63 Alinhamento de parcerias\nTime: parcerias"]
        I62["#62 Campanha @guiaunicamplimeira\nTime: marketing"]

        I49["#49 Seletor FT/FCA e /cursos\nTimes: cursos e integracoes"]
        I50["#50 Calendario por curso e .ics\nTime: integracoes"]
        I58["#58 Acoplar manual-do-bixo-ultimate\nTimes: parcerias e integracoes"]
        I43["#43 Mapa interativo de Limeira\nTimes: parcerias e integracoes"]
    end

    subgraph R2["Release 2: Semana da Calourada"]
        direction TB
        I55["#55 RFCs de Arquitetura por Area\nDocumentacao"]
        I56["#56 Supabase, MER e Auth Unicamp\nTime: integracoes"]
        I54["#54 Hub Comunidade e Legado\nTimes: parcerias e integracoes"]
        I52["#52 Calculadora de horas extras\nTime: integracoes"]
        I53["#53 Perfil Unico NextRound e DevFolio\nTimes: parcerias e integracoes"]
        I57["#57 Interesses, historico e Resend\nTimes: marketing e integracoes"]
        I64["#64 Upvote e ranking estilo Reddit\nTime: integracoes"]
        I65["#65 Mural de escambo e desapego\nTimes: marketing e integracoes"]
        I51["#51 Jogo isometrico SerrinhaGame\nTime: jogo"]
    end

    I48 --> I49
    I61 --> I49
    I49 --> I50
    I49 --> I58
    I59 --> I58
    I63 --> I58
    I49 --> I43
    I63 --> I43

    I49 -. "Divulgacao na lista" .-> I62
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
| Release 1 Tecnico | `#48 -> #49 -> #50 / #58 / #43` | Portal multi-curso FT e FCA pronto para a lista da Comvest |
| Release 1 Operacional | `#61 -> #49` e `#63 -> #58 / #43` | Dados de cursos e licencas liberando o desenvolvimento |
| Release 1 Lancamento | `#42 + #49 -> #62` | Revisao editorial e divulgacao coordenada no dia da lista |
| Release 2 Plataforma | `#55 -> #56 -> #57 / #65` | Persistencia Unicamp, recomendacao por e-mail e escambo seguro |
| Release 2 Carreira | `#49 -> #52 -> #53` | Calculo de horas e exportacao de curriculo e portfolio |
| Release 2 Imersivo | `#63 + #43 + #58 -> #51` | Jogo isometrico da calourada conectado ao mapa e ao manual |
