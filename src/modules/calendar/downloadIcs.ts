'use client';

// Aciona o download client-side de um arquivo .ics sem trafegar dados por servidor.
export function downloadIcsFile(content: string, filename: string): void {
  const safeName = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = safeName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Libera o objeto apos o disparo do download.
  setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 0);
}
