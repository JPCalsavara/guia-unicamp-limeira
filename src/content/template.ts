// Preenche os marcadores {chave} de um texto de conteudo com os valores dados.
// Marcador sem valor correspondente fica como esta, para aparecer na revisao.
export function fillTemplate(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
