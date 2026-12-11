# RFC-03: Autenticacao Unicamp sem Friccao e Governanca Open Source

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #55, #56, #59  
**Epico:** #60 Plataforma, Auth Unicamp, Recomendacao e Open Source

---

## 1. Problema

O portal precisa atender dois perfis distintos sem criar barreiras: calouros recem-aprovados que ainda nao possuem e-mail institucional da Unicamp e veteranos ou estudantes matriculados que acessam recursos comunitarios como votacao, escambo e digest por e-mail. Ao mesmo tempo, o repositorio sera aberto como Open Source, exigindo separacao rigorosa entre dados publicos comunitarios e dados pessoais protegidos pela LGPD.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Navegacao anonima em localStorage + OAuth Google restrito por dominio Unicamp | Calouro navega sem conta; login opcional com `@dac.unicamp.br`, `@g.unicamp.br`, `@unicamp.br`, `@ft.unicamp.br` e `@fca.unicamp.br` | Zero friccao na Lista de Aprovados e barreira forte contra spam em recursos comunitarios | Requer validacao dupla no OAuth e em trigger SQL no `auth.users` |
| Alternativa A: Magic Link por e-mail institucional sem OAuth | Usuario digita o e-mail Unicamp e recebe link de acesso unico | Nao depende de configuracao de Google Cloud OAuth com multiplos dominios `hd` | Mais lento no celular e sujeito a filtros de spam da universidade |
| Alternativa B: Conta livre com qualquer e-mail + verificacao posterior | Permite cadastro com Gmail pessoal e pede confirmacao de RA depois | Facilita onboarding rapido antes da matricula | Abre brecha para contas falsas no mural de escambo e no ranking |

### Alternativas para Governanca Open Source
- **Opcao Principal:** Codigo sob licenca **MIT** e textos editoriais sob **CC BY-SA 4.0**, com dados publicos em `src/data/` versionados via Pull Request e PII isolado no Supabase com Row Level Security.
- **Alternativa:** Licenca unica **Apache 2.0** para codigo e conteudo, simplificando termos mas reduzindo a protecao de atribuicao dos textos colaborativos.

---

## 3. Arquitetura de Autenticacao e Fronteira de Dados

```mermaid
flowchart LR
    Visitante["Calouro ou Visitante\nSem e-mail Unicamp"] --> Local["PreferencesProvider\nAdaptador localStorage"]
    Veterano["Estudante Unicamp\nOAuth Google"] --> Gate["Validacao de Dominio\nOAuth hd + Trigger PostgreSQL"]
    Gate -- "Dominio valido" --> Sync["POST /api/me/sync\nMescla perfil local"]
    Gate -- "Dominio invalido" --> Bloqueio["Acesso negado\nPermanece anonimo"]
    Sync --> Supabase["Supabase Auth + RLS\nPII isolado em producao"]
    Git["Repositorio GitHub\nMIT e CC BY-SA 4.0"] --> Catalogos["src/data/\nApenas dados publicos"]
```

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Confirmar a lista exata de dominios institucionais aceitos no login Unicamp.
- [ ] Decidir se ex-alunos ou professores com `@unicamp.br` podem publicar no mural de escambo.
- [ ] Aprovar adocao dupla de licenca MIT para codigo e CC BY-SA 4.0 para textos e guias.
- [ ] Definir fluxo de moderacao e canal de denuncia para atendimento a LGPD e exclusao de conta.
