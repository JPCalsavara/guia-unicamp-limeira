import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { InfoCard } from '@/components/InfoCard/InfoCard';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { StudentProfileModal } from '@/components/StudentProfileModal/StudentProfileModal';
import { OPEN_WELCOME_QUIZ_EVENT } from '@/components/WelcomeQuizModal/WelcomeQuizModal';
import { compact, toJsx } from '../serialize';
import type { ComponentDoc } from '../types';
import { LiveElsewhere, OpenButton } from './demo';

function ProfileModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OpenButton label="Abrir seletor de perfil" onClick={() => setOpen(true)} />
      <StudentProfileModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

const accessibilityWidget: ComponentDoc = {
  id: 'accessibility-widget',
  name: 'AccessibilityWidget',
  category: 'preferencias',
  sources: ['src/components/AccessibilityWidget/AccessibilityWidget.tsx'],
  summary:
    'Painel flutuante de acessibilidade: tamanho da fonte, filtros para daltonismo e alto contraste, ativação do VLibras e restauração do padrão. As escolhas ficam no cookie de preferências.',
  whenToUse: ['Já incluído no layout raiz.'],
  usedIn: ['Todas as páginas'],
  props: [],
  examples: [
    {
      title: 'Em uso nesta página',
      render: () => <LiveElsewhere text="Use o botão de acessibilidade no canto inferior da tela. As mudanças valem para os exemplos desta biblioteca também." />,
      jsx: () => '<AccessibilityWidget />',
    },
  ],
  notes: ['O estado vem de usePreferences, do módulo src/modules/preferences, que aplica atributos data-* no elemento html.'],
  accessibility: ['O painel é um diálogo que fecha com Esc e devolve o foco ao botão que o abriu.'],
};

const vlibras: ComponentDoc = {
  id: 'vlibras',
  name: 'VLibras',
  category: 'preferencias',
  sources: ['src/components/VLibras/VLibras.tsx'],
  summary: 'Carrega o widget oficial do VLibras, tradutor de português para Libras do governo federal, quando enabled é verdadeiro.',
  whenToUse: ['Controlado pelo AccessibilityWidget. Não renderize outra instância.'],
  props: [{ name: 'enabled', type: 'boolean', required: true, description: 'Carrega o script externo e mostra o widget.' }],
  examples: [
    {
      title: 'Como ativar',
      render: () => <LiveElsewhere text="Ative o VLibras pelo painel de acessibilidade. O script é baixado de vlibras.gov.br só quando a opção é ligada." />,
      jsx: () => `const { vlibrasActive } = usePreferences();\n\n<VLibras enabled={vlibrasActive} />`,
    },
  ],
};

const welcomeQuiz: ComponentDoc = {
  id: 'welcome-quiz-modal',
  name: 'WelcomeQuizModal',
  category: 'preferencias',
  sources: ['src/components/WelcomeQuizModal/WelcomeQuizModal.tsx'],
  summary:
    'Questionário de boas-vindas que pergunta curso, momento, interesse e carga, salva o perfil e recomenda por onde começar. Abre sozinho na primeira visita ou pelo evento OPEN_WELCOME_QUIZ_EVENT.',
  whenToUse: ['Já incluído no layout raiz. Para abrir de outro lugar, dispare o evento.'],
  usedIn: ['Todas as páginas'],
  props: [],
  examples: [
    {
      title: 'Abrir pelo evento',
      description: 'Responder o questionário altera o seu perfil salvo, como no portal.',
      render: () => <OpenButton label="Abrir questionário" onClick={() => window.dispatchEvent(new CustomEvent(OPEN_WELCOME_QUIZ_EVENT))} />,
      jsx: () =>
        `import { OPEN_WELCOME_QUIZ_EVENT } from '@/components/WelcomeQuizModal/WelcomeQuizModal';\n\nwindow.dispatchEvent(new CustomEvent(OPEN_WELCOME_QUIZ_EVENT));`,
    },
  ],
};

const studentProfileModal: ComponentDoc = {
  id: 'student-profile-modal',
  name: 'StudentProfileModal',
  category: 'preferencias',
  sources: ['src/components/StudentProfileModal/StudentProfileModal.tsx'],
  summary:
    'Seletor de perfil: campus como agrupamento visual, curso e ano. Salva no cookie de preferências, o que aplica o tema do curso e personaliza o conteúdo.',
  whenToUse: ['Aberto pelo botão de perfil da Navbar.'],
  props: [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Controla a exibição.' },
    { name: 'onClose', type: '() => void', required: true, description: 'Chamado ao fechar.' },
  ],
  examples: [
    {
      title: 'Controlada',
      description: 'Salvar altera o seu perfil real e pode trocar o tema do site.',
      render: () => <ProfileModalDemo />,
      jsx: () => `const [open, setOpen] = useState(false);\n\n<StudentProfileModal isOpen={open} onClose={() => setOpen(false)} />`,
    },
  ],
};

const shareWhatsApp: ComponentDoc = {
  id: 'share-whatsapp-button',
  name: 'ShareWhatsAppButton',
  category: 'preferencias',
  sources: ['src/components/ShareWhatsAppButton/ShareWhatsAppButton.tsx'],
  blockType: 'shareWhatsApp',
  summary: 'Par de botões para compartilhar uma seção no WhatsApp e copiar o link com âncora.',
  whenToUse: ['Ao final de seções que estudantes repassam em grupos, como prazos e modelos de e-mail.', 'Callout e CopyTemplate o incluem pela chave share.'],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Usado na mensagem padrão e nos rótulos acessíveis.' },
    { name: 'sectionId', type: 'string', description: 'Âncora acrescentada ao link.' },
    { name: 'path', type: 'string', description: 'Caminho do link. Padrão: a página atual.' },
    { name: 'customMessage', type: 'string', description: 'Substitui a mensagem padrão. No JSON, a chave é message.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { title: 'Calendário de matrícula', sectionId: 'matricula', customMessage: '' },
      controls: [
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'text', name: 'sectionId', label: 'Âncora' },
        { kind: 'text', name: 'customMessage', label: 'Mensagem' },
      ],
      render: (v) => (
        <ShareWhatsAppButton title={v.title as string} sectionId={(v.sectionId as string) || undefined} customMessage={(v.customMessage as string) || undefined} />
      ),
      jsx: (v) => toJsx('ShareWhatsAppButton', compact({ title: v.title, sectionId: v.sectionId, customMessage: v.customMessage })),
      json: (v) => ({ type: 'shareWhatsApp', title: v.title, sectionId: v.sectionId, message: v.customMessage || 'Mensagem enviada junto com o link:' }),
    },
  ],
};

const infoCard: ComponentDoc = {
  id: 'info-card',
  name: 'InfoCard',
  category: 'preferencias',
  sources: ['src/components/InfoCard/InfoCard.tsx'],
  summary: 'Cartão com título, corpo livre e detalhe expansível opcional. Aceita qualquer ReactNode no corpo e no detalhe.',
  whenToUse: ['Componentes de domínio que precisam de corpo em JSX. Para conteúdo em JSON, prefira o Card do bloco cards.'],
  usedIn: ['BsiTadsModule'],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Título.' },
    { name: 'body', type: 'ReactNode', required: true, description: 'Corpo do cartão.' },
    { name: 'headingLevel', type: "'h2' | 'h3' | 'h4' | 'h5'", default: "'h3'", description: 'Nível do título.' },
    { name: 'icon', type: 'ReactNode', description: 'Ícone, tratado como decorativo.' },
    { name: 'detail', type: 'ReactNode', description: 'Conteúdo expansível.' },
    { name: 'detailLabel', type: 'string', default: 'texto de infoCard.json', description: 'Rótulo do botão de expandir.' },
  ],
  examples: [
    {
      title: 'Playground',
      values: { title: 'Como funciona o CR', detail: true, detailLabel: '' },
      controls: [
        { kind: 'text', name: 'title', label: 'Título' },
        { kind: 'boolean', name: 'detail', label: 'Detalhe expansível' },
        { kind: 'text', name: 'detailLabel', label: 'Rótulo do detalhe' },
      ],
      render: (v) => (
        <div style={{ maxWidth: 420 }}>
          <InfoCard
            title={v.title as string}
            icon={<Lightbulb size={20} />}
            body={<p>O coeficiente de rendimento é a média ponderada das notas pelos créditos.</p>}
            detail={v.detail ? <p>Disciplinas trancadas não entram no cálculo.</p> : undefined}
            detailLabel={(v.detailLabel as string) || undefined}
          />
        </div>
      ),
      jsx: (v) =>
        `<InfoCard\n  title="${v.title}"\n  icon={<Lightbulb size={20} />}\n  body={<p>O coeficiente de rendimento é a média ponderada.</p>}${v.detail ? '\n  detail={<p>Disciplinas trancadas não entram no cálculo.</p>}' : ''}${v.detailLabel ? `\n  detailLabel="${v.detailLabel}"` : ''}\n/>`,
    },
  ],
  accessibility: ['O botão de detalhe usa aria-expanded e aria-controls.'],
};

export const preferencesDocs: ComponentDoc[] = [
  accessibilityWidget,
  vlibras,
  welcomeQuiz,
  studentProfileModal,
  shareWhatsApp,
  infoCard,
];
