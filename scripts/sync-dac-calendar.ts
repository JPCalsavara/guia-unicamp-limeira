// Script auditavel de ingestao do Calendario Escolar Oficial de Graduacao da DAC.
// Uso: npx tsx scripts/sync-dac-calendar.ts
// Conformidade ADR 0004: gera snapshot versionado exclusivamente da fonte publica oficial da DAC.

import fs from 'node:fs';
import path from 'node:path';
import {
  parseDacCalendarHtml,
  type DacCalendarEvent,
  type DacCalendarSnapshot,
} from '../src/modules/calendar/dacParser';

const TARGET_YEARS = [2026, 2027];
const OUTPUT_PATH = path.resolve(
  process.cwd(),
  'src/content/data/dacCalendarEvents.json',
);

async function fetchDacCalendarYear(year: number): Promise<{
  url: string;
  events: DacCalendarEvent[];
}> {
  const url = `https://www.dac.unicamp.br/portal/calendario/${year}/graduacao/aluno`;
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'GuiaUnicampLimeira/1.0 (calendario-educacional-aberto)',
      Accept: 'text/html; charset=utf-8',
    },
  });

  if (!response.ok) {
    throw new Error(`Falha ao consultar ${url}: HTTP ${response.status}`);
  }

  const html = await response.text();
  const events = parseDacCalendarHtml(html, year, url);
  if (events.length < 20) {
    throw new Error(
      `Snapshot suspeito para ${year}: apenas ${events.length} eventos extraidos.`,
    );
  }

  return { url, events };
}

async function main() {
  const allEvents: DacCalendarEvent[] = [];
  const sourceUrls: Record<string, string> = {};

  for (const year of TARGET_YEARS) {
    console.log(`Sincronizando calendario oficial da DAC para ${year}...`);
    const { url, events } = await fetchDacCalendarYear(year);
    sourceUrls[String(year)] = url;
    allEvents.push(...events);

    const essentials = events.filter((e) => e.tier === 'essential').length;
    console.log(
      `  ${year}: ${events.length} eventos extraidos · ${essentials} essenciais · ${events.length - essentials} administrativos`,
    );
  }

  const snapshot: DacCalendarSnapshot = {
    syncedAt: new Date().toISOString().slice(0, 10),
    years: TARGET_YEARS,
    sourceUrls,
    events: allEvents,
  };

  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(`Snapshot salvo com sucesso em ${OUTPUT_PATH} (${allEvents.length} eventos).`);
}

main().catch((err) => {
  console.error('Erro ao sincronizar calendario DAC:', err);
  process.exit(1);
});
