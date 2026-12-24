// Gera o codigo exibido nos exemplos a partir das props reais do exemplo.

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const INDENT = '  ';

function quote(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
}

// Literal de JavaScript legivel, com quebra de linha so quando necessario.
export function toLiteral(value: unknown, depth = 0): string {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'string') return quote(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (typeof value === 'function') return '() => {}';
  const pad = INDENT.repeat(depth + 1);
  const close = INDENT.repeat(depth);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const items = value.map((item) => toLiteral(item, depth + 1));
    const inline = `[${items.join(', ')}]`;
    if (inline.length <= 60 && !inline.includes('\n')) return inline;
    return `[\n${items.map((item) => `${pad}${item}`).join(',\n')},\n${close}]`;
  }
  const entries = Object.entries(value as Record<string, unknown>).filter(([, entry]) => entry !== undefined);
  if (entries.length === 0) return '{}';
  const parts = entries.map(([key, entry]) => `${IDENTIFIER.test(key) ? key : quote(key)}: ${toLiteral(entry, depth + 1)}`);
  const inline = `{ ${parts.join(', ')} }`;
  if (inline.length <= 60 && !inline.includes('\n')) return inline;
  return `{\n${parts.map((part) => `${pad}${part}`).join(',\n')},\n${close}}`;
}

function propToJsx(name: string, value: unknown): string | null {
  if (value === undefined || value === null || value === '') return null;
  if (value === true) return name;
  if (typeof value === 'string' && !value.includes('\n') && !value.includes('"')) return `${name}="${value}"`;
  if (typeof value === 'function') return `${name}={${(value as { docName?: string }).docName ?? '() => {}'}}`;
  const literal = toLiteral(value, 1);
  return `${name}={${literal}}`;
}

// Elemento JSX com as props na ordem recebida. children e texto ou outro
// trecho de JSX ja formatado.
export function toJsx(name: string, props: Record<string, unknown> = {}, children?: string): string {
  const attrs = Object.entries(props)
    .map(([key, value]) => propToJsx(key, value))
    .filter((attr): attr is string => attr !== null);
  const multiline = attrs.length > 2 || attrs.some((attr) => attr.includes('\n')) || attrs.join(' ').length > 50;
  const open = multiline
    ? `<${name}\n${attrs.map((attr) => `${INDENT}${attr}`).join('\n')}\n`
    : `<${name}${attrs.length ? ` ${attrs.join(' ')}` : ''}`;
  if (children === undefined) return `${open}${multiline ? '' : ' '}/>`;
  const body = children
    .split('\n')
    .map((line) => (line ? `${INDENT}${line}` : line))
    .join('\n');
  return `${open}>\n${body}\n</${name}>`;
}

// Marca uma funcao com o nome exibido no codigo, como onToggle={alternar}.
export function named<T extends (...args: never[]) => unknown>(fn: T, docName: string): T {
  return Object.assign(fn, { docName });
}

// Remove chaves sem valor antes de exibir um bloco em JSON.
export function compact<T extends Record<string, unknown>>(value: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined && entry !== '' && entry !== false)
  ) as Partial<T>;
}

export function toJson(value: unknown): string {
  return JSON.stringify(value, null, 2);
}
