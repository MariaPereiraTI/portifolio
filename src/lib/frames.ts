/**
 * Sequência de quadros do fundo. Os arquivos são baixados uma vez; só alguns quadros
 * ficam decodificados na memória: os fixos (1 a cada 3) e os próximos do ponto atual.
 */
const sorted = (files: Record<string, string>) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url);

const hiUrls = sorted(
  import.meta.glob<string>('../assets/frames/*.webp', { eager: true, query: '?url', import: 'default' })
);
const loUrls = sorted(
  import.meta.glob<string>('../assets/frames-lo/*.webp', { eager: true, query: '?url', import: 'default' })
);

/** Conexão lenta ou economia de dados: usa os quadros leves e não baixa o resto em segundo plano. */
const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const frugal = !!connection && (!!connection.saveData || /^(slow-2g|2g|3g)$/.test(connection.effectiveType ?? ''));

/** Celular em pé: só o miolo do quadro (o rosto) aparece, então ele é recortado e decodificado em boa resolução. */
const isPortrait = () => innerWidth < 768;
const CROP = { x: 0.28, w: 0.44 };
const wide = (isPortrait() || innerWidth * Math.min(devicePixelRatio || 1, 2) > 1500) && !frugal;
const urls = wide ? hiUrls : loUrls;

export const FRAME_COUNT = urls.length;

const WINDOW_CACHE = 36; // quadros decodificados além dos fixos
const isPinned = (i: number) => i % 3 === 0 || i === FRAME_COUNT - 1;

const blobs = new Map<number, Promise<Blob>>();
const bitmaps = new Map<number, ImageBitmap>();
const decoding = new Set<number>();
const listeners = new Set<() => void>();
let width = 0;
let center = 0;
let started = false;

const targetWidth = () =>
  isPortrait()
    ? // o recorte cobre a altura da tela: largura = altura * 16/9 * fração recortada
      Math.min(Math.ceil(innerHeight * Math.min(devicePixelRatio || 1, 2) * (16 / 9) * CROP.w), 1100)
    : Math.min(Math.ceil(innerWidth * Math.min(devicePixelRatio || 1, 1.25)), 1440);

function blobOf(i: number) {
  let blob = blobs.get(i);
  if (!blob) {
    blob = fetch(urls[i]).then((r) => r.blob());
    blobs.set(i, blob);
  }
  return blob;
}

function evict() {
  const loose = [...bitmaps.keys()].filter((i) => !isPinned(i));
  if (loose.length <= WINDOW_CACHE) return;
  loose
    .sort((a, b) => Math.abs(b - center) - Math.abs(a - center))
    .slice(0, loose.length - WINDOW_CACHE)
    .forEach((i) => {
      bitmaps.get(i)?.close();
      bitmaps.delete(i);
    });
}

async function decode(i: number) {
  if (i < 0 || i >= FRAME_COUNT || bitmaps.has(i) || decoding.has(i)) return;
  decoding.add(i);
  const forWidth = width;
  try {
    const blob = await blobOf(i);
    let bitmap: ImageBitmap;
    if (isPortrait()) {
      // tamanho de origem conhecido (hi 2560×1440, lo 1280×720): recorta direto, sem decodificar o quadro inteiro
      const W = urls === hiUrls ? 2560 : 1280;
      const H = (W * 9) / 16;
      bitmap = await createImageBitmap(blob, Math.round(W * CROP.x), 0, Math.round(W * CROP.w), H, {
        resizeWidth: forWidth,
        resizeQuality: 'high',
      });
    } else {
      bitmap = await createImageBitmap(blob, { resizeWidth: forWidth, resizeQuality: 'high' });
    }
    if (forWidth !== width) return bitmap.close();
    bitmaps.set(i, bitmap);
    evict();
    listeners.forEach((l) => l());
  } catch {
    blobs.delete(i); // tenta de novo na próxima vez que o quadro for pedido
  } finally {
    decoding.delete(i);
  }
}

/** Posição inicial na animação, para carregar primeiro o que a pessoa vai ver (ex.: recarregou no meio da página). */
function initialIndex() {
  const range = document.documentElement.scrollHeight - innerHeight;
  return range > 0 ? Math.round(Math.min(Math.max(scrollY / range, 0), 1) * (FRAME_COUNT - 1)) : 0;
}

/** Decodifica a lista em ordem, poucos por vez, para não disputar banda e CPU com o resto da página. */
async function pool(list: number[], size: number) {
  const queue = [...list];
  await Promise.all(
    Array.from({ length: size }, async () => {
      for (let i = queue.shift(); i !== undefined; i = queue.shift()) await decode(i);
    })
  );
}

/** Primeiro o quadro visível e os vizinhos fixos; depois, só com folga, baixa o resto. */
function start() {
  if (started) return;
  started = true;
  width = targetWidth();
  center = initialIndex();
  const order = [...Array(FRAME_COUNT).keys()];
  const pinned = order.filter(isPinned);
  const byDistance = (a: number, b: number) => Math.abs(a - center) - Math.abs(b - center);
  decode(center);
  pool([...pinned].sort(byDistance), 4).then(() => {
    if (frugal) return;
    const rest = order.filter((n) => !isPinned(n)).sort(byDistance);
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb) : setTimeout(cb, 200));
    const next = () => {
      const i = rest.shift();
      if (i === undefined) return;
      blobOf(i)
        .catch(() => {})
        .then(() => idle(next));
    };
    idle(next);
  });
  let timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const next = targetWidth();
      if (Math.abs(next - width) / width < 0.3) return;
      width = next;
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
      pool(pinned, 4);
      want(center, 0);
    }, 250);
  });
}

/** Pede os quadros ao redor de `index`, com mais alcance na direção do movimento. */
export function want(index: number, direction: number) {
  start();
  center = index;
  for (let k = 0; k <= 18; k++) {
    decode(index + direction * k);
    if (k <= 6) decode(index - direction * k);
    if (direction === 0) decode(index + k);
  }
}

/** Quadro decodificado mais próximo de `index`, para a tela nunca ficar em branco. */
export function nearestDecoded(index: number) {
  for (let d = 0; d < FRAME_COUNT; d++) {
    const hit = bitmaps.get(index - d) ?? bitmaps.get(index + d);
    if (hit) return hit;
  }
}

export function onFrameDecoded(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
