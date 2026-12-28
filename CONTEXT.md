# Contexto de Domínio: Guia Unicamp Limeira, FT e FCA

Glossário canônico de domínio do portal **Guia Unicamp Limeira**, abrangendo os catorze cursos de graduação da Faculdade de Tecnologia FT no Campus I e da Faculdade de Ciências Aplicadas FCA no Campus II da Unicamp em Limeira. Para a visão estrutural dos quatro macro-domínios do projeto, consulte `CONTEXT-MAP.md`.

## Glossário do Domínio

### Unidades e Estrutura Acadêmica em Limeira
- **FT:** Faculdade de Tecnologia da Unicamp, localizada no Campus I de Limeira, responsável pelos cursos de BSI, TADS, Engenharia Ambiental, Engenharia de Telecomunicações, Engenharia de Transportes, Tecnologia em Saneamento Ambiental e pela oferta compartilhada de Inteligência Artificial e Ciência de Dados.
- **FCA:** Faculdade de Ciências Aplicadas da Unicamp, localizada no Campus II de Limeira, responsável pelos cursos de Administração, Administração Pública, Ciências do Esporte, Engenharia de Manufatura, Engenharia de Produção, Nutrição, Relações Internacionais e pela oferta compartilhada de Inteligência Artificial e Ciência de Dados.
- **BSI:** Bacharelado em Sistemas de Informação, período integral, 8 semestres na FT, código DAC 94g.
- **TADS:** Tecnologia em Análise e Desenvolvimento de Sistemas, período noturno na FT, código DAC 36t, com 7 semestres até o catálogo 2025 e 6 semestres a partir do catálogo 2026.
- **IACD:** Bacharelado em Inteligência Artificial e Ciência de Dados, período integral, 8 semestres, código DAC 113g, oferecido em parceria compartilhada entre FT e FCA a partir do catálogo 2027 com três ênfases oficiais: CI, GD e SE.
- **NGC:** Núcleo Geral Comum de Humanidades e Formação Interdisciplinar da FCA, composto por disciplinas obrigatórias NC e dois blocos eletivos de humanidades presentes em todos os cursos da unidade.
- **Cursos Extintos de Gestão da FCA:** Antigos bacharelados de Gestão do Agronegócio 103, Gestão de Comércio Internacional 104, Gestão de Empresas 105 e Gestão de Políticas Públicas 106, extintos em 2014 e substituídos oficialmente por Administração 109g e Administração Pública 110g.
- **Catálogo por Ano de Ingresso:** Regra da Unicamp pela qual cada estudante segue a matriz curricular vigente no ano de sua matrícula inicial, exigindo seleção de versão por turma na grade interativa.
- **CR:** Coeficiente de Rendimento, média ponderada das notas de todas as disciplinas cursadas ponderadas pelos respectivos créditos na Unicamp.
- **CP:** Coeficiente de Progressão, percentual de créditos já concluídos em relação à carga total exigida pelo catálogo do curso.
- **Grade DAC Online:** Plataforma oficial mantida pela Diretoria Acadêmica para acompanhamento da integralização curricular e emissão de históricos.
- **Vetor de Disciplina:** Distribuição semanal das horas em Teoria T, Prática P, Laboratório L, Orientação O, Distância D, Orientação de Extensão OE e Prática de Extensão PE ao longo de quinze semanas letivas.
- **DEAPE:** Diretoria Executiva de Apoio e Permanência Estudantil, órgão oficial da Unicamp responsável pela homologação de termos de estágio e benefícios de permanência em Limeira e Campinas.
- **Contemporaneidade do Estágio:** Regra que exige matrícula na disciplina de estágio no mesmo semestre letivo em que o estágio remunerado é executado para que haja aproveitamento formal.
- **Estágio em Regime CLT:** Exigência formal da Unicamp de abertura de termo de estágio obrigatório não remunerado para estudantes contratados via CLT quando aplicável ao catálogo do curso.
- **Curricularização da Extensão:** Exigência regulamentar de no mínimo dez por cento da carga do curso em atividades de extensão universitária, implementada nos catálogos da FT e da FCA a partir de 2023.
- **Calculadora de Horas Complementares:** Ferramenta interativa client-side para simulação de aproveitamento de certificados, iniciação científica, monitoria e atividades acadêmicas conforme as normativas oficiais de cada curso.
- **Armadilha da Equivalência:** Risco no qual o estudante cursa matéria equivalente sem carga de extensão, gerando déficit irreversível de horas que impede a colação de grau.
- **Disciplina Extracurricular:** Disciplina cursada após o cumprimento de todas as eletivas, identificada com a marcação X no e-DAC, aproveitável em atividades complementares.
- **Planejamento de Iniciação Científica:** Cronograma orientado pelo corpo docente com busca de orientador para submissão em editais PIBIC e FAPESP.
- **Colação de Grau Solene e Colação em Gabinete:** Ritos oficiais e gratuitos da Unicamp para outorga de grau e emissão do Diploma Digital DAC com assinatura ICP-Brasil.
- **Guia de Navegação do Portal:** Bloco explicativo com direcionamento de fluxos por momento da graduação e mapa de recursos de busca e acessibilidade.
- **Compartilhamento Dark Social:** Distribuição orgânica de links do guia por meio de canais privados de mensagens entre discentes, viabilizada por botões de compartilhamento direto no WhatsApp.

### Identidade Visual, Temas e Interface
- **Azul Institucional e Verde Institucional:** Paleta base da plataforma no modo claro, com contraste verificado em WCAG nível AA.
- **Temas por Curso:** Personalização cromática e tipográfica por curso e grupo de cursos no modo claro, definida em `src/content/themes/` conforme a ADR 0014.
- **Modo Escuro Único:** Modo opcional escolhido na navegação e salvo no cookie de preferências, único para todos os cursos conforme a ADR 0015. Troca apenas as cores; forma e tipografia seguem o tema do curso.
- **Hero Section de Primeira Dobra:** Seção inicial da página que preenche a abertura da janela junto com o cabeçalho.

### Dados, Conteúdo e Conformidade
- **Fonte Canônica Oficial:** Portal, sistema ou canal mantido diretamente pela Unicamp, DAC, FT, FCA, DEAPE ou Prefeitura do Campus responsável pela publicação de informações em tempo real.
- **Fonte Única de Recursos:** Regra de que um recurso aparece em um único arquivo de dados em `src/content/` ou `src/data/` e os demais derivam dele.
- **Vídeo Recomendado:** Vídeo externo curado com título e canal fiéis ao original, com identificador único em `careerExpanded.ts`.
- **Pesquisa de Mercado:** Recurso externo apresentado em cartão próprio sem reproduzir números voláteis.
- **Navegação Acessível e Painel de Acessibilidade Ativa:** Conformidade WCAG nível AA com navegação por teclado, filtros para daltonismo, ajuste tipográfico e VLibras.

## Decisões Arquiteturais Registradas
- **ADR 0001:** Estilo textual sem marcas artificiais de escrita, proibindo travessões, parênteses circulares e emojis decorativos.
- **ADR 0002:** Responsividade mobile-first obrigatória em qualquer tela ou dispositivo.
- **ADR 0003:** Acessibilidade digital WCAG nível AA e estratégia de Squash and Merge em branches de trabalho integradas em dev.
- **ADR 0004:** GitHub Issues como tracker oficial e desacoplamento de dados voláteis via links para fontes canônicas oficiais.
- **ADR 0005:** Concisão e clareza orientada à essência da informação para o estudante.
- **ADR 0006:** Otimização contínua guiada por telemetria e análise de uso do portal.
- **ADR 0007:** Hospedagem na Vercel com Analytics integrado e observabilidade contínua.
- **ADR 0008:** Versionamento semântico com releases automáticos e proteção de branch.
- **ADR 0009:** Padronização de código com ESLint.
- **ADR 0010:** Fluxo Git Flow com integração via Squash and Merge em dev e promoção controlada para main via Merge Commit.
- **ADR 0011:** Arquitetura modular desacoplada e orientada a domínios.
- **ADR 0012:** Monólito modular e topologia de repositórios.
- **ADR 0013:** Personalização por curso com cookie único de preferências e conteúdo base como fallback.
- **ADR 0014:** Mecanismo de temas visuais por curso com herança por grupo.
- **ADR 0015:** Modo escuro único independente do tema do curso.
