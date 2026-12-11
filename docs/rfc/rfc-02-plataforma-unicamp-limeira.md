# RFC-02: Plataforma de Dados, Recomendacao e Telemetria

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #55, #56, #57, #67  
**Epico:** #60 Plataforma, Auth Unicamp, Recomendacao e Open Source

---

## 1. Problema

O portal atual funciona com catalogos estaticos em `src/data/` e preferencias salvas apenas em `localStorage`. Embora a telemetria basica tenha sido refinada na issue `#67` para envio ao Vercel Analytics e `/api/telemetry`, ainda nao existe persistencia relacional para historico de uso, interesses do estudante, ranqueamento personalizado de eventos e envio segmentado de resumo semanal por e-mail.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Supabase PostgreSQL + Route Handlers + Resend | Banco relacional gerenciado com RLS, endpoints em `src/app/api/*` e Cron semanal da Vercel | Baixo custo inicial, integracao direta com Next.js 15, regras isoladas em `src/modules/` | Exige gestao de migracoes SQL e controle de limites no plano gratuito |
| Alternativa A: Backend separado em NestJS ou Fastify | API dedicada com banco PostgreSQL proprio fora da Vercel | Maior controle para filas pesadas e jobs de longa duracao | Aumenta complexidade operacional e custo de manutencao para o time atual |
| Alternativa B: Personalizacao 100% client-side sem banco | Calcular afinidade e historico apenas no navegador sem sincronizacao | Zero infraestrutura de banco e menor risco de exposicao de PII | Nao suporta digest por e-mail, perde historico ao trocar de aparelho e nao alimenta rankings globais |

---

## 3. Arquitetura e Modelo Entidade-Relacionamento

```mermaid
erDiagram
    USERS {
        uuid id PK
        string email UK
        string name
        string campus
        string course_slug
        int catalog_year
        boolean email_opt_in
        string email_frequency
        timestamp created_at
    }
    INTERESTS {
        uuid id PK
        string slug UK
        string label
        string category
    }
    USER_INTERESTS {
        uuid user_id PK, FK
        uuid interest_id PK, FK
        int weight
    }
    CATALOG_ITEMS {
        uuid id PK
        string external_slug UK
        string type
        string title
        string campus_scope
        timestamp event_starts_at
        boolean is_active
    }
    ITEM_INTERESTS {
        uuid item_id PK, FK
        uuid interest_id PK, FK
    }
    USER_INTERACTIONS {
        uuid id PK
        uuid user_id FK
        uuid item_id FK
        string action
        int score_delta
        timestamp created_at
    }
    EMAIL_LOGS {
        uuid id PK
        uuid user_id FK
        string campaign_key
        jsonb recommended_item_ids
        timestamp sent_at
        string status
    }

    USERS ||--o{ USER_INTERESTS : "seleciona"
    INTERESTS ||--o{ USER_INTERESTS : "agrupa"
    USERS ||--o{ USER_INTERACTIONS : "gera"
    CATALOG_ITEMS ||--o{ USER_INTERACTIONS : "recebe"
    CATALOG_ITEMS ||--o{ ITEM_INTERESTS : "classificado_em"
    INTERESTS ||--o{ ITEM_INTERESTS : "marca"
    USERS ||--o{ EMAIL_LOGS : "recebe"
```

### Contratos de API Previstos
- `GET` e `PATCH /api/me/preferences`: le e atualiza curso, campus, opt-in de e-mail e interesses.
- `POST /api/me/sync`: mescla o estado inicial de `localStorage` no primeiro login.
- `POST /api/interactions`: registra `view`, `like`, `bookmark`, `rsvp` ou `complete`.
- `GET /api/recommendations`: entrega ranking por interesses para autenticados ou por campus e curso para visitantes.
- `POST /api/cron/digest`: dispara resumo semanal via Resend com link de descadastro em um clique.

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Confirmar Supabase como banco oficial da Release 2 ou optar por alternativa externa.
- [ ] Definir quais eventos de `src/lib/analytics.ts` alimentam o algoritmo de recomendacao.
- [ ] Validar a frequencia do digest por e-mail entre semanal, quinzenal ou configuravel pelo aluno.
- [ ] Definir criterio de expiracao para eventos antigos na tabela `CATALOG_ITEMS`.
