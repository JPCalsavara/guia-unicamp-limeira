import React, { useState } from 'react';
import { CommentThread } from '@/components/Mural/CommentThread';
import { MuralBoard } from '@/components/Mural/MuralBoard';
import { MuralFilters } from '@/components/Mural/MuralFilters';
import { MuralQuestionCard } from '@/components/Mural/MuralQuestionCard';
import { NewQuestionForm } from '@/components/Mural/NewQuestionForm';
import { OfficialAnswer } from '@/components/Mural/OfficialAnswer';
import { UpvoteButton } from '@/components/Mural/UpvoteButton';
import { muralSeedData, muralSortOptions, type MuralAnswer, type MuralQuestion } from '@/data/mural';
import { toJsx } from '../serialize';
import type { ComponentDoc } from '../types';

const ANSWER: MuralAnswer = {
  id: 'resposta-exemplo',
  conteudo: 'O pedido é feito pelo sistema da DAC dentro do prazo do calendário acadêmico.',
  timestamp: '2026-03-02T12:00:00.000Z',
  isOfficial: true,
  authorRole: 'Coordenação de curso',
};

const QUESTION: MuralQuestion = {
  id: 'pergunta-exemplo',
  titulo: 'Como peço a dispensa de uma disciplina?',
  descricao: 'Cursei uma matéria parecida em outra faculdade e queria aproveitar os créditos.',
  autor: 'Estudante de BSI',
  category: 'academico',
  categoryLabel: 'Acadêmico',
  upvotes: 12,
  createdAt: '2026-03-01T12:00:00.000Z',
  officialAnswer: ANSWER,
  comments: [{ id: 'comentario-exemplo', autor: 'Veterano', conteudo: 'Leve a ementa da disciplina cursada.', timestamp: '2026-03-01T15:00:00.000Z' }],
};

function UpvoteDemo({ initial }: { initial: number }) {
  const [voted, setVoted] = useState(false);
  return <UpvoteButton count={initial + (voted ? 1 : 0)} voted={voted} onToggle={() => setVoted((value) => !value)} />;
}

function QuestionCardDemo() {
  const [voted, setVoted] = useState(false);
  return (
    <MuralQuestionCard
      question={{ ...QUESTION, upvotes: QUESTION.upvotes + (voted ? 1 : 0) }}
      voted={voted}
      onToggleVote={() => setVoted((value) => !value)}
    />
  );
}

function FiltersDemo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('todas');
  const [sortId, setSortId] = useState<string>(muralSortOptions[0].id);
  return (
    <MuralFilters
      searchTerm={searchTerm}
      category={category}
      sortId={sortId}
      onSearchChange={setSearchTerm}
      onCategoryChange={setCategory}
      onSortChange={setSortId}
    />
  );
}

const muralBoard: ComponentDoc = {
  id: 'mural-board',
  name: 'MuralBoard',
  category: 'mural',
  sources: ['src/components/Mural/MuralBoard.tsx'],
  summary:
    'Mural de dúvidas completo: filtros, lista de perguntas ordenada, votos guardados no navegador e formulário para nova pergunta. Compõe os demais componentes do mural.',
  whenToUse: ['Página de dúvidas da comunidade.'],
  usedIn: ['/duvidas'],
  props: [{ name: 'seedData', type: 'MuralQuestion[]', required: true, description: 'Perguntas iniciais, normalmente muralSeedData.' }],
  examples: [
    {
      title: 'Com as perguntas do portal',
      wide: true,
      render: () => <MuralBoard seedData={muralSeedData} />,
      jsx: () => `import { muralSeedData } from '@/data/mural';\n\n<MuralBoard seedData={muralSeedData} />`,
    },
  ],
  notes: ['Filtro e ordenação ficam em src/lib/mural.ts e são testados separadamente.'],
};

const muralFilters: ComponentDoc = {
  id: 'mural-filters',
  name: 'MuralFilters',
  category: 'mural',
  sources: ['src/components/Mural/MuralFilters.tsx'],
  summary: 'Busca, filtro de categoria e ordenação do mural. Componente controlado: o estado fica em quem o usa.',
  whenToUse: ['Dentro do MuralBoard.'],
  props: [
    { name: 'searchTerm', type: 'string', required: true, description: 'Texto da busca.' },
    { name: 'category', type: 'string', required: true, description: "Categoria ativa ou 'todas'." },
    { name: 'sortId', type: 'string', required: true, description: 'Ordenação ativa, de muralSortOptions.' },
    { name: 'onSearchChange', type: '(value: string) => void', required: true, description: 'Nova busca.' },
    { name: 'onCategoryChange', type: '(value: string) => void', required: true, description: 'Nova categoria.' },
    { name: 'onSortChange', type: '(value: string) => void', required: true, description: 'Nova ordenação.' },
  ],
  examples: [
    {
      title: 'Controlado',
      render: () => <FiltersDemo />,
      jsx: () =>
        `<MuralFilters\n  searchTerm={searchTerm}\n  category={category}\n  sortId={sortId}\n  onSearchChange={setSearchTerm}\n  onCategoryChange={setCategory}\n  onSortChange={setSortId}\n/>`,
    },
  ],
};

const muralQuestionCard: ComponentDoc = {
  id: 'mural-question-card',
  name: 'MuralQuestionCard',
  category: 'mural',
  sources: ['src/components/Mural/MuralQuestionCard.tsx'],
  summary: 'Pergunta do mural com voto, categoria, autor, data e a conversa com resposta oficial.',
  whenToUse: ['Item da lista do MuralBoard.'],
  props: [
    { name: 'question', type: 'MuralQuestion', required: true, description: 'Pergunta, comentários e resposta oficial.' },
    { name: 'voted', type: 'boolean', required: true, description: 'Se o visitante já votou.' },
    { name: 'onToggleVote', type: '() => void', required: true, description: 'Alterna o voto.' },
  ],
  examples: [
    {
      title: 'Pergunta com resposta oficial',
      render: () => <QuestionCardDemo />,
      jsx: () => toJsx('MuralQuestionCard', { question: QUESTION }).replace('\n/>', '\n  voted={voted}\n  onToggleVote={alternarVoto}\n/>'),
    },
  ],
};

const upvoteButton: ComponentDoc = {
  id: 'upvote-button',
  name: 'UpvoteButton',
  category: 'mural',
  sources: ['src/components/Mural/UpvoteButton.tsx'],
  summary: 'Botão de voto com contador anunciado a leitores de tela.',
  whenToUse: ['Votar em perguntas do mural.'],
  props: [
    { name: 'count', type: 'number', required: true, description: 'Total de votos.' },
    { name: 'voted', type: 'boolean', required: true, description: 'Estado do voto.' },
    { name: 'onToggle', type: '() => void', required: true, description: 'Alterna o voto.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { count: 7 },
      controls: [{ kind: 'number', name: 'count', label: 'Votos iniciais', min: 0, max: 999 }],
      render: (v) => <UpvoteDemo key={String(v.count)} initial={Number(v.count)} />,
      jsx: (v) => `<UpvoteButton count={${Number(v.count)}} voted={voted} onToggle={() => setVoted(!voted)} />`,
    },
  ],
  accessibility: ['Usa aria-pressed e aria-label que mudam com o estado do voto.'],
};

const commentThread: ComponentDoc = {
  id: 'comment-thread',
  name: 'CommentThread',
  category: 'mural',
  sources: ['src/components/Mural/CommentThread.tsx'],
  summary: 'Conversa recolhível de uma pergunta, com resumo da quantidade de comentários e a resposta oficial no topo.',
  whenToUse: ['Dentro do MuralQuestionCard.'],
  props: [
    { name: 'comments', type: 'MuralComment[]', required: true, description: 'Comentários.' },
    { name: 'officialAnswer', type: 'MuralAnswer', description: 'Resposta oficial exibida antes dos comentários.' },
  ],
  examples: [
    {
      title: 'Com comentários',
      render: () => <CommentThread comments={QUESTION.comments} officialAnswer={ANSWER} />,
      jsx: () => toJsx('CommentThread', { comments: QUESTION.comments, officialAnswer: ANSWER }),
    },
    {
      title: 'Sem comentários',
      render: () => <CommentThread comments={[]} />,
      jsx: () => '<CommentThread comments={[]} />',
    },
  ],
};

const officialAnswer: ComponentDoc = {
  id: 'official-answer',
  name: 'OfficialAnswer',
  category: 'mural',
  sources: ['src/components/Mural/OfficialAnswer.tsx'],
  summary: 'Resposta oficial de uma pergunta, com selo e papel de quem respondeu.',
  whenToUse: ['Dentro do CommentThread.'],
  props: [{ name: 'answer', type: 'MuralAnswer', required: true, description: 'Conteúdo e authorRole.' }],
  examples: [
    {
      title: 'Resposta',
      render: () => <OfficialAnswer answer={ANSWER} />,
      jsx: () => toJsx('OfficialAnswer', { answer: ANSWER }),
    },
  ],
  accessibility: ['É marcada com role note e aria-label próprio.'],
};

const newQuestionForm: ComponentDoc = {
  id: 'new-question-form',
  name: 'NewQuestionForm',
  category: 'mural',
  sources: ['src/components/Mural/NewQuestionForm.tsx'],
  summary: 'Formulário de nova pergunta com validação de src/lib/mural.ts e mensagens de erro acessíveis.',
  whenToUse: ['Ao final do MuralBoard.'],
  props: [],
  examples: [{ title: 'Ao vivo', description: 'Envie vazio para ver a validação.', render: () => <NewQuestionForm />, jsx: () => '<NewQuestionForm />' }],
};

export const muralDocs: ComponentDoc[] = [
  muralBoard,
  muralQuestionCard,
  muralFilters,
  upvoteButton,
  commentThread,
  officialAnswer,
  newQuestionForm,
];
