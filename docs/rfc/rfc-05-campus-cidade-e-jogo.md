# RFC-05: Dominio Campus, Cidade e Jogo da Calourada

**Status:** Proposta para Alinhamento  
**Data:** 2026-12-11  
**Issues relacionadas:** #43, #51, #63  
**Epico:** #45 Dominio Campus e Cidade com Mapa Interativo e Jogo da Calourada

---

## 1. Problema

Calouros recem-chegados a Limeira enfrentam dificuldade para localizar predios da FT e da FCA, pontos de onibus, restaurantes, moradias e servicos no entorno. Alem da consulta objetiva em mapa para a Release 1, a Release 2 propoe uma experiencia ludica com um jogo 2D isometrico adaptado de `MarceloSantosBMDev/SerrinhaGame` para engajar na semana da calourada.

---

## 2. Opcao Principal vs Alternativas

| Abordagem | Descricao | Pros | Contras |
|---|---|---|---|
| Opcao Principal: Mapa Leaflet com OpenStreetMap na R1 + Jogo Canvas 2D na R2 | Dados GeoJSON versionados no Git em camadas e jogo isometrico em rota `/campus/jogo` com D-pad mobile | Sem custo de API de mapas do Google, leve em dispositivos moveis e entrega incremental por release | Exige curadoria de coordenadas na `#63` e adaptacao de controles touch no jogo |
| Alternativa A: Google Maps Embed ou Mapbox pago | Usar tiles proprietarios com busca nativa de estabelecimentos | Visual familiar e rotas de transito em tempo real | Risco de cobranca por quota em picos da lista de aprovados e dependencia de chave de API |
| Alternativa B: Tour guiado com fotos 360 ou lista estatica filtravel | Substituir o mapa interativo ou o jogo por cartoes com links externos para Google Maps | Reduz esforco de engenharia em mais de 60 por cento | Menor poder de exploracao espacial e perde o diferencial de divulgacao viral da calourada |

---

## 3. Arquitetura de Campus, Mapa e Jogo

```mermaid
flowchart LR
    Curadoria["#63 Alinhamento e Curadoria\nLocais e Licenca SerrinhaGame"] --> Geo["src/data/campusMap.ts\nCamadas: FT, FCA, RU, Onibus, Moradia"]
    Geo --> Mapa["#43 Mapa Interativo\nLeaflet + Filtros por Campus"]
    Curadoria --> Jogo["#51 Jogo Isometrico\n/campus/jogo + D-pad Mobile"]
    Geo -. "Pontos de referencia reais" .-> Jogo
```

---

## 4. Checklist de Decisoes para a Reuniao

- [ ] Definir as camadas obrigatorias do mapa para a Release 1 entre campi, restaurantes, moradias, saude e transporte.
- [ ] Confirmar licenca e escopo minimo do MVP do jogo `#51` para a Release 2 como numero de missoes e predios.
- [ ] Decidir se parceiros locais do `#22` ganham destaque visual diferenciado no mapa da `#43`.
- [ ] Validar requisitos de acessibilidade WCAG AA para o mapa, oferecendo lista textual equivalente ao lado do canvas.
