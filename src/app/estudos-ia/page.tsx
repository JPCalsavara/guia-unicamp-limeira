'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PromptBox } from '@/components/PromptBox/PromptBox';
import {
  Cpu,
  Brain,
  Terminal,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Workflow,
  Youtube,
  ExternalLink
} from 'lucide-react';
import { DocSidebar } from '@/components/DocSidebar/DocSidebar';
import { getPageTopics } from '@/data/contentCatalog';
import styles from './estudos-ia.module.scss';

const aiTopics = getPageTopics('estudos-ia');

export default function EstudosIaPage() {
  const practiceComparisons = [
    {
      bad: 'Pedir solução pronta de listas de exercícios para entrega no Moodle.',
      good: 'Resolver primeiro no papel e solicitar à IA apenas indicação do ponto de partida lógico.',
    },
    {
      bad: 'Copiar blocos inteiros de código sem compreender os parâmetros internos.',
      good: 'Solicitar explicação detalhada sobre cada parâmetro e comportamento de bibliotecas novas.',
    },
    {
      bad: 'Usar modelos abertos sem o contexto específico da disciplina da FT.',
      good: 'Ancorar o contexto diretamente nos slides oficiais fornecidos pelo docente via NotebookLM.',
    },
    {
      bad: 'Delegar a escrita integral de relatórios de laboratório e monografias.',
      good: 'Escrever o texto autoral e utilizar a IA apenas para revisão sintática e consistência gramatical.',
    },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.pageHeader}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.headerBadge}>
            <Cpu size={16} />
            <span>Metodologia de Estudos e Ferramentas Inteligentes</span>
          </div>

          <h1 className={styles.pageTitle}>
            Uso Estratégico de Inteligência Artificial nos Estudos e no Desenvolvimento
          </h1>

          <p className={styles.pageDescription}>
            Aprenda a usar NotebookLM e Google Gemini como mentores de estudo ativo, extraia planos de aula e domine a transição para agentes de código.
          </p>
        </motion.div>
      </section>

      {/* Conteúdo com Barra Lateral Esquerda */}
      <div className={styles.contentWithSidebar}>
        <aside className={styles.sidebarAside}>
          <DocSidebar topics={aiTopics} title="IA" />
        </aside>

        <div className={styles.mainContentArea}>
          {/* NotebookLM */}
          <section id="notebooklm-cerebro" className={styles.sectionBlock}>
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Brain size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Google NotebookLM: Seu Segundo Cérebro Acadêmico</h2>
              <p className={styles.cardSubtitle}>
                Como estudar com modelos que operam ancorados exclusivamente nos materiais das disciplinas da FT
              </p>
            </div>
          </div>

          <div className={styles.notebookGrid}>
            <div className={styles.notebookCard}>
              <h3 className={styles.notebookTitle}>Ancoragem Estrita em Documentos</h3>
              <p className={styles.notebookText}>
                O NotebookLM responde fundamentado apenas nos arquivos enviados pelo estudante, minimizando alucinações e citando as páginas exatas de referência.
              </p>
            </div>

            <div className={styles.notebookCard}>
              <h3 className={styles.notebookTitle}>Organização por Disciplina</h3>
              <p className={styles.notebookText}>
                Crie um caderno digital dedicado para cada matéria. Carregue slides do Moodle, notas de aula, listas de exercícios e provas antigas de veteranos.
              </p>
            </div>

            <div className={styles.notebookCard}>
              <h3 className={styles.notebookTitle}>Simulados no Padrão do Docente</h3>
              <p className={styles.notebookText}>
                Gere questões dissertativas no estilo de provas anteriores para treinar a profundidade e a linguagem cobradas pelo docente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PromptBox para Extração de Planos de Aula */}
      <section id="prompts-estruturados" className={styles.sectionBlock}>
        <PromptBox />
      </section>

      {/* Método Construa na Mão e Feynman */}
      <section id="metodologias-estudo" className={styles.sectionBlock}>
        <div className={styles.methodsGrid}>
          <div className={styles.methodCard}>
            <div className={styles.methodHeader}>
              <Workflow size={22} className={styles.methodIcon} />
              <h3 className={styles.methodTitle}>Método: Construa na Mão Primeiro, Refatore com IA Depois</h3>
            </div>
            <p className={styles.methodText}>
              Evite gerar código do zero com ferramentas automatizadas no aprendizado inicial:
            </p>
            <ol className={styles.methodSteps}>
              <li>
                <strong>Etapa 1, Construção Manual:</strong> Implemente a lógica inicial de algoritmos, conexões com bancos e estruturas linha por linha para fixar fluxo e sintaxe.
              </li>
              <li>
                <strong>Etapa 2, Refatoração Assistida:</strong> Submeta o código pronto à IA para avaliar arquitetura, tratamento de exceções, segurança e complexidade assintótica.
              </li>
            </ol>
          </div>

          <div className={styles.methodCard}>
            <div className={styles.methodHeader}>
              <Lightbulb size={22} className={styles.methodIcon} />
              <h3 className={styles.methodTitle}>Método Socrático e Técnica Feynman</h3>
            </div>
            <p className={styles.methodText}>
              Utilize a IA como interlocutor crítico para testar a profundidade da compreensão:
            </p>
            <ul className={styles.methodSteps}>
              <li>
                <strong>Técnica Feynman:</strong> Explique um conceito teórico complexo e peça para o modelo identificar falhas ou imprecisões no raciocínio.
              </li>
              <li>
                <strong>Rubber Duck Socrático:</strong> Ao debugar erros, envie o log e peça perguntas guiadas sobre a arquitetura em vez da correção direta.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tabela de Boas Práticas */}
      <section id="boas-praticas-ia" className={styles.sectionBlock}>
        <div className={styles.blockCard}>
          <h2 className={styles.cardTitle}>Boas Práticas no Uso Acadêmico de IA</h2>
          <p className={styles.cardSubtitle}>
            Como potencializar seu aprendizado sem atrofiar seu raciocínio crítico e capacidade técnica
          </p>

          <div
            className={styles.practicesTable}
            role="table"
            aria-label="Comparativo de boas práticas no uso acadêmico de inteligência artificial"
          >
            <div className={styles.tableHead} role="rowgroup">
              <div role="row" style={{ display: 'contents' }}>
                <span className={styles.headBad} role="columnheader">Prática Prejudicial</span>
                <span className={styles.headGood} role="columnheader">Prática Recomendada</span>
              </div>
            </div>

            <div role="rowgroup" style={{ display: 'contents' }}>
              {practiceComparisons.map((row, idx) => (
                <div key={idx} className={styles.tableRow} role="row">
                  <div className={styles.badCell} role="cell">
                    <XCircle size={18} className={styles.badIcon} aria-hidden="true" />
                    <span>{row.bad}</span>
                  </div>
                  <div className={styles.goodCell} role="cell">
                    <CheckCircle2 size={18} className={styles.goodIcon} aria-hidden="true" />
                    <span>{row.good}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chatbots vs Agentes Autônomos */}
      <section id="transicao-agentes" className={styles.sectionBlock}>
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Terminal size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>IA no Desenvolvimento: Chatbots versus Agentes de Código</h2>
              <p className={styles.cardSubtitle}>
                A evolução de janelas de chat no navegador para ferramentas integradas ao ambiente de trabalho
              </p>
            </div>
          </div>

          <div className={styles.agentsGrid}>
            <div className={styles.agentCard}>
              <h3 className={styles.agentTitle}>Chatbots no Navegador</h3>
              <p className={styles.agentDesc}>
                Ambiente reativo no navegador com cópia manual de trechos, sem acesso aos arquivos locais ou comandos do terminal.
              </p>
            </div>

            <div className={styles.agentCard}>
              <h3 className={styles.agentTitle}>Agentes Autônomos e Ciclo ReAct</h3>
              <p className={styles.agentDesc}>
                Sistemas que inspecionam o repositório, editam arquivos diretamente no disco e executam testes e linters para validar modificações.
              </p>
            </div>

            <div className={styles.agentCard}>
              <h3 className={styles.agentTitle}>Ferramentas e Protocolo MCP</h3>
              <p className={styles.agentDesc}>
                Padrão aberto que conecta modelos a bancos de dados, servidores de documentação e terminais de linha de comando.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fundamentos Teóricos e Redes Neurais: Canais Internacionais */}
      <section id="fundamentos-ia-canais" className={styles.sectionBlock}>
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Youtube size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Fundamentos de Redes Neurais e Inteligência Artificial</h2>
              <p className={styles.cardSubtitle}>
                Canais internacionais de referência para compreender a teoria matemática e a engenharia de modelos de linguagem
              </p>
            </div>
          </div>

          <div className={styles.channelsGrid}>
            <div className={styles.channelCard}>
              <div className={styles.channelCardHeader}>
                <div>
                  <span className={styles.channelBadge}>Redes Neurais e LLMs</span>
                  <h3 className={styles.channelTitle}>Andrej Karpathy</h3>
                </div>
                <Youtube size={20} className={styles.youtubeIcon} />
              </div>
              <p className={styles.channelDesc}>
                Série Neural Networks Zero to Hero, construindo redes neurais, retropropagação e modelos GPT do zero em código Python puro.
              </p>
              <a
                href="https://www.youtube.com/watch?v=VMj-3S1tku0&list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelActionBtn}
              >
                <Youtube size={16} />
                <span>Assistir Série no YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className={styles.channelCard}>
              <div className={styles.channelCardHeader}>
                <div>
                  <span className={styles.channelBadge}>Matemática Visual</span>
                  <h3 className={styles.channelTitle}>3Blue1Brown</h3>
                </div>
                <Youtube size={20} className={styles.youtubeIcon} />
              </div>
              <p className={styles.channelDesc}>
                Animações visuais intuitivas sobre a essência de álgebra linear, cálculo e a geometria de redes neurais profundas.
              </p>
              <a
                href="https://www.youtube.com/c/3blue1brown"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelActionBtn}
              >
                <Youtube size={16} />
                <span>Acessar Canal 3Blue1Brown</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className={styles.channelCard}>
              <div className={styles.channelCardHeader}>
                <div>
                  <span className={styles.channelBadge}>Machine Learning e Estatística</span>
                  <h3 className={styles.channelTitle}>StatQuest com Josh Starmer</h3>
                </div>
                <Youtube size={20} className={styles.youtubeIcon} />
              </div>
              <p className={styles.channelDesc}>
                Fundamentos de estatística, algoritmos de machine learning e redes neurais explicados passo a passo de forma acessível.
              </p>
              <a
                href="https://www.youtube.com/@statquest"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelActionBtn}
              >
                <Youtube size={16} />
                <span>Acessar Canal StatQuest</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}
