# RFC-04: Dominio Academico, Cursos FT e FCA e Manual do Bixo

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #48, #49, #50, #58, #61  
**Epico:** #44 Dominio Academico e Cursos para FT e FCA

---

## 1. Problema

Hoje o guia esta centrado na realidade de BSI e TADS na Faculdade de Tecnologia. Para atender todos os aprovados de Limeira na Release 1, o sistema precisa escalar para os 5 cursos da FT e os 9 cursos da FCA, adaptar o calendario academico com exportacao `.ics` e integrar os capitulos do projeto `otbox/manual-do-bixo-ultimate` na rota `/calouros`.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Catalogo tipado por curso em `src/data/` + rotas `/cursos/[slug]` + sync de Markdown do Manual do Bixo | Dados estruturados no Git preenchidos via template `#61`, seletor global no `PreferencesProvider` e importacao de `capitulos/*.md` | Conteudo auditavel via PR, SEO forte por curso, zero dependencia de runtime externo | Exige coleta colaborativa com CAs e script ou PR de sincronizacao com o repositorio do manual |
| Alternativa A: CMS Headless externo como Sanity ou Notion API | CAs e veteranos editam paginas de cursos diretamente em painel visual | Atualiza texto sem abrir PR no GitHub | Cria dependencia externa, quebra o modelo de revisao por Gatekeeper e dificulta testes automatizados |
| Alternativa B: Apenas iframe ou link externo para o Manual do Bixo HQ | Redireciona `/calouros` para o projeto Astro externo em vez de sincronizar capitulos | Implementacao em poucas horas | Quebra busca local vetorizada, acessibilidade WCAG AA unificada e experiencia offline/mobile |

---

## 3. Arquitetura de Conteudo Multi-Curso

```mermaid
flowchart TD
    Coleta["#61 Template de Coleta\nCAs e Veteranos FT e FCA"] --> Catalogo["src/data/courses.ts\n14 cursos FT e FCA"]
    ManualRepo["otbox/manual-do-bixo-ultimate\ncapitulos/*.md"] --> SyncScript["Sync e Parser\nConformidade ADR 0001 e WCAG"]

    Catalogo --> Seletor["#49 Seletor Global\nPreferencesProvider + /cursos/slug"]
    Seletor --> Calendario["#50 Calendario Academico\nFiltro por curso/campus + .ics"]
    Seletor --> Calouros["#58 Rota /calouros\nManual + Trilha do Bixo"]
    SyncScript --> Calouros
```

### Escopo dos 14 Cursos Mapeados
- **FT:** BSI, TADS, Engenharia Ambiental, Engenharia de Telecomunicacoes e Engenharia de Transportes.
- **FCA:** Administracao, Administracao Publica, Ciencias do Esporte, Engenharia de Manufatura, Engenharia de Producao, Gestao de Agronegocio, Gestao de Comercio Internacional, Gestao de Politicas Publicas e Nutricao.

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Validar os campos minimos do template `#61` para nao travar a entrega dos CAs antes da lista.
- [ ] Definir o que fazer caso algum curso nao envie dados a tempo: exibir pagina padrao do campus ou ocultar rota.
- [ ] Confirmar estrategia de acoplamento com `otbox/manual-do-bixo-ultimate`: Fase 1 Markdown na rota `/calouros` e Fase 2 HQ em `/calouros/hq`.
- [ ] Definir se o exportador `.ics` da `#50` cobre apenas datas gerais da DAC ou tambem eventos especificos da semana de recepcao.
