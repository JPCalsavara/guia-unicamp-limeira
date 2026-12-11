# RFC-07: Dominio Comunidade, Social e Escambo

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #54, #64, #65  
**Epico:** #47 Dominio Comunidade e Legado

---

## 1. Problema

A memoria das gestoes estudantis, projetos open source da comunidade e produtos feitos por alunos fica dispersa em grupos temporarios de mensagens. Alem disso, estudantes precisam de um mecanismo confiavel de ranqueamento de dicas e duvidas na `#64` e de um mural seguro para venda, troca e desapego na `#65` restrito a comunidade Unicamp.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Hub `/comunidade` no Git + Upvote e Escambo no Supabase com Auth Unicamp | Conteudo historico e hall da fama versionados em PR; votos e anuncios dinamicos no Supabase sem intermediar pagamento | Separa legado estatico de interacao dinamica, impede contas falsas no escambo e reduz risco juridico | Depende da entrega da `#56` na Release 2 e requer fluxo simples de denuncia e moderacao |
| Alternativa A: Mural de escambo aberto via link de formulario externo ou grupo de WhatsApp | Portal apenas lista regras e redireciona para canal externo | Zero codigo de backend ou moderacao no portal | Baixa organizacao, sem busca por campus ou categoria e sem verificacao automatica de vinculo Unicamp |
| Alternativa B: Upvote anonimo por cookie ou IP sem login Unicamp | Permite votar na `#64` sem autenticacao previa | Mais votos rapidos por parte de visitantes | Vulneravel a manipulacao de ranking e spam automatizado |

---

## 3. Arquitetura do Dominio Comunidade

```mermaid
flowchart TD
    GitHub["Repositorio Git\nsrc/data/community.ts"] --> Hub["#54 Hub /comunidade\nHall da Fama, Gestoes e Produtos"]
    Auth["#56 Auth Unicamp\nSupabase + RLS"] --> Upvote["#64 Upvote e Ranking\nDicas, Produtos e Duvidas"]
    Auth --> Escambo["#65 Mural de Escambo\nLivros, Moveis, Ingressos"]
    Hub --> Upvote
    Escambo --> Contato["Contato Direto\nWhatsApp ou E-mail Institucional\nSem Pagamento no Portal"]
```

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Definir o algoritmo de ranking da `#64` entre saldo absoluto de votos ou pontuacao com decaimento por tempo estilo Reddit.
- [ ] Estabelecer prazo de expiracao automatica dos anuncios de escambo na `#65`, por exemplo 30 dias com renovacao em um clique.
- [ ] Definir quem atua como moderador de denuncias no escambo entre lideres de nucleo ou CAs parceiros.
- [ ] Confirmar criterios de entrada no Hall da Fama e Produtos da Comunidade na `#54`.
