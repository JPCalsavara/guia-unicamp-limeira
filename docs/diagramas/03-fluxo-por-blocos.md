# Fluxos de Dependencia por Bloco e Epico

Este documento detalha o caminho interno de dependencias dentro de cada bloco principal do projeto, facilitando a distribuicao entre os nucleos e o acompanhamento por epico.

## Bloco 1: Plataforma, Auth, Dados e Open Source, Epico #60

```mermaid
flowchart LR
    I67["#67 Telemetria e Analytics\nIntegrado em dev"]
    I48["#48 Metadados e Context Map\nRelease 1"]
    I59["#59 Kit Open Source e Licencas\nRelease 1"]
    I42["#42 Revisao de textos\nRelease 1"]
    I55["#55 RFCs de Arquitetura\nAlinhamento"]
    I56["#56 Supabase, MER e Auth Unicamp\nRelease 2"]
    I57["#57 Interesses, historico e Resend\nRelease 2"]

    I55 --> I56
    I56 --> I57
    I67 -. "Eventos de leitura e clique" .-> I57
    I59 -. "Isolamento LGPD e PII" .-> I56
    I48 -. "Contexto de campus e curso" .-> I56
```

## Bloco 2: Academico e Cursos FT e FCA, Epico #44

```mermaid
flowchart LR
    I61["#61 Template e coleta de cursos\nTime: cursos | Release 1"]
    I48["#48 Metadados e Context Map\nRelease 1"]
    I59["#59 Kit Open Source\nRelease 1"]
    I63["#63 Alinhamento Manual do Bixo\nTime: parcerias | Release 1"]

    I49["#49 Seletor FT/FCA e /cursos\nRelease 1"]
    I50["#50 Calendario por curso e .ics\nRelease 1"]
    I58["#58 Acoplar manual-do-bixo-ultimate\nRelease 1"]

    I61 --> I49
    I48 --> I49
    I49 --> I50
    I49 --> I58
    I59 --> I58
    I63 --> I58
```

## Bloco 3: Campus, Cidade e Jogo da Calourada, Epico #45

```mermaid
flowchart LR
    I49["#49 Seletor FT/FCA\nPre-requisito"]
    I63["#63 Alinhamento SerrinhaGame e locais\nTime: parcerias | Release 1"]
    I58["#58 Manual do Bixo\nRelease 1"]

    I43["#43 Mapa interativo de Limeira\nRelease 1"]
    I51["#51 Jogo isometrico da calourada\nRelease 2"]

    I49 --> I43
    I63 --> I43
    I63 --> I51
    I43 -. "Coordenadas e pontos reais" .-> I51
    I58 -. "Roteiro de missoes do bixo" .-> I51
```

## Bloco 4: Carreira e Ferramentas, Epico #46

```mermaid
flowchart LR
    I49["#49 Seletor FT/FCA e /cursos\nCarga horaria por curso"]
    I63["#63 Alinhamento NextRound e DevFolio\nTime: parcerias"]

    I52["#52 Verificador de horas extras\nRelease 2"]
    I53["#53 Perfil Unico -> NextRound e DevFolio\nRelease 2"]

    I49 --> I52
    I49 --> I53
    I52 --> I53
    I63 --> I53
```

## Bloco 5: Comunidade, Social e Legado, Epico #47

```mermaid
flowchart LR
    I48["#48 Metadados Limeira\nRelease 1"]
    I59["#59 Kit Open Source\nRelease 1"]
    I56["#56 Auth Unicamp e Supabase\nRelease 2"]

    I54["#54 Hub Comunidade e Legado\nRelease 2"]
    I64["#64 Upvote e ranking estilo Reddit\nRelease 2"]
    I65["#65 Mural de escambo e desapego\nRelease 2"]

    I48 --> I54
    I59 --> I54
    I54 --> I64
    I56 -. "Anti-spam por conta Unicamp" .-> I64
    I56 --> I65
```

## Bloco 6: Operacao, Conteudo e Marketing, Issues Transversais

```mermaid
flowchart LR
    I61["#61 Coleta de cursos FT e FCA\nTime: cursos"]
    I63["#63 Parcerias e licencas\nTime: parcerias"]
    I42["#42 Revisao editorial\nTime: cursos"]
    I49["#49 Paginas /cursos\nEngenharia"]
    I58["#58 Manual do Bixo\nEngenharia"]
    I43["#43 Mapa de Limeira\nEngenharia"]
    I62["#62 Campanha @guiaunicamplimeira\nTime: marketing"]

    I61 --> I49
    I63 --> I58
    I63 --> I43
    I49 --> I62
    I58 --> I62
    I43 --> I62
    I42 --> I62
```
