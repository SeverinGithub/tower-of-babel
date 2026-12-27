/** Taktgeber, der auch in einem Tab im Hintergrund weiterläuft. Normale Timer bremst der Browser dort. */
export function backgroundTicker(ms: number, tick: () => void) {
  const url = URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), ${ms})`], { type: 'text/javascript' }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  worker.onmessage = tick;
}
