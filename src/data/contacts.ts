import content from '@/content/data/contacts.json';

// O e-mail de suporte pode ser trocado por ambiente; sem a variavel, vale o do conteudo.
export const PROJECT_SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || content.supportEmail;

export const PROJECT_CONTRIBUTING_URL = content.contributingUrl;
