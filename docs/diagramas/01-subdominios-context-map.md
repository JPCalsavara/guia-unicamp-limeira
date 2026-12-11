# Mapa de Subdominios e Contextos Delimitados

Este documento apresenta os subdominios propostos para a evolucao do Guia Unicamp Limeira, organizando os contextos delimitadores conforme a ADR 0011 entre Dominio Principal, Subdominios de Suporte e Subdominios Genericos.

## 1. Visao Geral dos Subdominios

```mermaid
flowchart TB
    subgraph Core["Dominio Principal: Jornada Discente em Limeira"]
        Academico["Subdominio Academico e Cursos\nIssues #49, #50, #58, #61\nSeletor FT e FCA, Calendario .ics, Manual do Bixo"]
        Campus["Subdominio Campus e Cidade\nIssues #43, #51\nMapa de Limeira, Moradia, Transporte e Jogo 2D"]
        Carreira["Subdominio Carreira e Ferramentas\nIssues #52, #53\nHoras Extracurriculares, NextRound, DevFolio"]
    end

    subgraph Supporting["Subdominios de Suporte: Comunidade e Engajamento"]
        Comunidade["Subdominio Comunidade e Legado\nIssues #54, #64, #65\nHub Comunidade, Upvote e Ranking, Escambo"]
        Recomendacao["Subdominio Personalizacao e Digest\nIssue #57\nInteresses, Historico, Recomendacao e Resend"]
        Operacao["Subdominio Ecossistema e Divulgacao\nIssues #62, #63\nMarketing @guiaunicamplimeira e Parcerias"]
    end

    subgraph Generic["Subdominios Genericos: Plataforma e Governanca"]
        Preferencias["Nucleo de Preferencias e Perfil\nIssues #48, #49\nPreferencesProvider, localStorage e Sync"]
        AuthDados["Autenticacao Unicamp e Dados\nIssues #55, #56\nSupabase, MER, Google OAuth hd e RLS"]
        Observabilidade["Telemetria e Qualidade\nIssues #42, #67\nVercel Analytics, /api/telemetry, Gatekeeper"]
        OpenSource["Governanca Open Source\nIssue #59\nMIT, CC BY-SA 4.0, CONTRIBUTING e LGPD"]
    end

    Preferencias --> Academico
    Preferencias --> Campus
    Preferencias --> Carreira
    Preferencias --> Comunidade

    AuthDados --> Recomendacao
    AuthDados --> Comunidade
    Observabilidade --> Recomendacao
    OpenSource --> Comunidade
    Operacao --> Academico
    Operacao --> Campus
```

## 2. Integracoes Externas e Fronteiras de Contexto

```mermaid
flowchart LR
    Portal["Guia Unicamp Limeira\nNext.js 15 App Router"]

    subgraph ExternosConteudo["Repositorios e Fontes Externas"]
        ManualBixo["otbox/manual-do-bixo-ultimate\nCapitulos Markdown e HQ"]
        Serrinha["MarceloSantosBMDev/SerrinhaGame\nEngine 2D Isometrica"]
        NextRound["NextRound e DevFolio\nExportacao de CV e Portfolio"]
        DAC["Fontes Canonicas DAC e Comvest\nCalendario e Catalogos Oficiais"]
    end

    subgraph Infra["Infraestrutura e Servicos"]
        Supabase["Supabase\nPostgreSQL, Auth OAuth e RLS"]
        Vercel["Vercel\nHosting, Cron e Analytics"]
        Resend["Resend\nDigest Semanal LGPD"]
    end

    ManualBixo -- "Sync Markdown e Rewrite HQ" --> Portal
    Serrinha -- "Fork e Adaptacao Canvas" --> Portal
    Portal -- "JSON de Perfil e Habilidades" --> NextRound
    DAC -- "Links Canonicos ADR 0004" --> Portal

    Portal <--> Supabase
    Portal --> Vercel
    Portal --> Resend
```

## 3. Responsabilidades por Contexto Delimitado

| Contexto | Tipo | Epico | Responsabilidade Central | Estado Atual |
|---|---|---|---|---|
| Preferencias e Perfil | Generico | #60 e #44 | Manter perfil sem login para calouros em `localStorage` e sincronizar quando autenticado | Base em `src/modules/preferences` |
| Autenticacao e Dados | Generico | #60 | Isolar PII, validar dominios Unicamp no OAuth e aplicar RLS no PostgreSQL | Especificado na #55, pendente na #56 |
| Telemetria e Analytics | Generico | #60 | Capturar leituras mobile e cliques com contexto de curso e campus sem erro serverless | Concluido na #67 em `dev` |
| Governanca Open Source | Generico | #60 | Separar dados publicos no Git de dados privados em banco e definir licencas | Pendente na #59 |
| Academico e Cursos | Principal | #44 | Adaptar portal para todos os cursos da FT e FCA, calendario `.ics` e Manual do Bixo | Pendente em #49, #50, #58, #61 |
| Campus e Cidade | Principal | #45 | Mapear entorno de Limeira e gamificar ambientacao da calourada com jogo 2D | Pendente em #43 e #51 |
| Carreira e Ferramentas | Principal | #46 | Calcular horas complementares e integrar perfil com NextRound e DevFolio | Pendente em #52 e #53 |
| Comunidade e Legado | Suporte | #47 | Reunir entidades, hall da fama, ranking estilo Reddit e mural de escambo | Pendente em #54, #64 e #65 |
| Personalizacao e Digest | Suporte | #60 | Ranquear eventos e itens por interesse e enviar resumo semanal via Resend | Pendente na #57 |
