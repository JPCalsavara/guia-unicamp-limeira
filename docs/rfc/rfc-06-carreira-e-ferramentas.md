# RFC-06: Dominio Carreira e Ferramentas

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #52, #53, #63  
**Epico:** #46 Dominio Carreira e Ferramentas com Horas Extracurriculares e NextRound

---

## 1. Problema

Estudantes da FT e FCA frequentemente descobrem tarde demais as regras de horas complementares, extensao e estagio obrigatorio de seus cursos, alem de perderem tempo preenchendo manualmente curriculos e portfolios. A Release 2 busca oferecer um verificador pratico de horas e conectar o perfil do estudante as ferramentas `NextRound` e `DevFolio`.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Verificador client-side em `localStorage` + exportacao JSON para NextRound e DevFolio | Calculo local com metas por curso sem enviar historico escolar para servidor e ponte via URL ou JSON | Privacidade total do aluno, funciona offline e evita manter parser pesado de PDF da DAC | Regras de horas variam por catalogo anual e exigem atualizacao no `src/data/` |
| Alternativa A: Parser automatico de historico escolar em PDF no backend | Aluno envia PDF do SIGA e o servidor extrai materias e horas automaticamente | Menor digitacao manual pelo estudante | Alta fragilidade quando a DAC muda o layout do PDF e risco de privacidade ao trafegar historico |
| Alternativa B: Integracao via API privada com NextRound e DevFolio | Sincronizacao em tempo real por OAuth compartilhado entre os projetos | Experiencia unificada sem exportar arquivo | Aumenta acoplamento entre repositorios e exige infraestrutura adicional de autenticacao |

---

## 3. Fluxo de Dados de Carreira

```mermaid
flowchart LR
    Curso["#49 Curso e Catalogo\nMetas de Horas"] --> Calc["#52 Verificador de Horas\nClient-side localStorage"]
    Calc --> Resumo["Resumo de Competencias\nExtensao, Estagio e Projetos"]
    Resumo --> Ponte["#53 Perfil Unico\nExportacao JSON ou Query Params"]
    Ponte --> NextRound["NextRound\nGeracao de Curriculo"]
    Ponte --> DevFolio["DevFolio\nMontagem de Portfolio"]
```

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Confirmar se a `#52` cobre inicialmente apenas os cursos da FT ou ja nasce preparada para os 14 cursos FT e FCA.
- [ ] Alinhar com os mantenedores do NextRound e DevFolio na `#63` o formato exato de contrato JSON ou deep link aceito na `#53`.
- [ ] Definir se o progresso de horas pode ser salvo opcionalmente no Supabase na `#56` para quem logar com conta Unicamp.
