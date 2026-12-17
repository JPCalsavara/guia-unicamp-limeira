import type { LinkAction } from '@/content/schema';

// Atributos de ancora para uma acao de link. Links externos abrem em nova janela.
export function linkProps(action: LinkAction) {
  return action.external
    ? { href: action.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': action.ariaLabel }
    : { href: action.href, 'aria-label': action.ariaLabel };
}
