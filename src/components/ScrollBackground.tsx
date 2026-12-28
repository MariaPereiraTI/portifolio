import { useEffect, useRef } from 'react';
import { FRAME_COUNT, nearestDecoded, onFrameDecoded, want } from '../lib/frames';

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Escurecimento máximo do fundo. No desktop o texto fica numa coluna à esquerda com uma sombra própria, então o fundo pode respirar. */
const darken = () => (innerWidth >= 768 ? 0.42 : 0.55);
/** Em telas largas a personagem desloca-se para a direita, liberando a coluna do texto. */
const offset = (width: number, height: number) => (width / height > 1.15 ? width * 0.12 : 0);

/**
 * Um único fundo fixo para a página toda. A animação avança com a rolagem e os quadros
 * vizinhos são misturados, então o movimento é contínuo em vez de dar saltos de 24 fps.
 * A abertura fica sem escurecimento; ele aumenta conforme a página é percorrida.
 */
export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const shade = shadeRef.current!;
    const scrim = scrimRef.current!;
    const ctx = canvas.getContext('2d', { alpha: false })!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const last = FRAME_COUNT - 1;
    let current = 0;
    let request = 0;
    let previous = 0;
    let velocity = 0;
    let direction = 0;
    let drawnKey = '';
    let disposed = false;

    /** Onde a animação termina: quando a seção "Sobre" começa a entrar na tela, logo depois dos projetos. */
    const animationEnd = () => {
      const about = document.getElementById('sobre');
      const end = (about ? about.getBoundingClientRect().top + scrollY : document.documentElement.scrollHeight) - innerHeight * 0.25;
      return Math.max(end, innerHeight);
    };
    const goal = () => Math.min(Math.max(scrollY / animationEnd(), 0), 1) * last;

    const cover = (bitmap: ImageBitmap) => {
      const { width, height } = canvas;
      const sx = width / bitmap.width;
      const sy = height / bitmap.height;
      if (innerWidth < 768) {
        // celular: close no rosto, cobrindo a tela inteira e centralizado nele (o nariz fica no meio do quadro)
        const scale = Math.max(sx, sy);
        const w = bitmap.width * scale;
        const h = bitmap.height * scale;
        ctx.drawImage(bitmap, (width - w) / 2, (height - h) / 2, w, h);
        return;
      }
      // cobre a tela, sem cortar o gesto inteiro em celulares estreitos
      const scale = Math.min(Math.max(sx, sy), Math.min(sx, sy) * 1.9);
      const w = bitmap.width * scale;
      const h = bitmap.height * scale;
      ctx.drawImage(bitmap, (width - w) / 2 + offset(width, height), (height - h) / 2, w, h);
    };

    const draw = () => {
      const a = Math.floor(current);
      const mix = current - a;
      want(Math.round(current), direction);
      const from = nearestDecoded(a);
      const to = mix > 0.02 && a < last ? nearestDecoded(a + 1) : undefined;
      if (!from) return;
      const key = `${a}:${Math.round(mix * 50)}:${canvas.width}:${from.width}:${to?.width ?? 0}`;
      if (key === drawnKey) return;
      drawnKey = key;
      ctx.imageSmoothingQuality = 'high'; // o padrão do canvas é 'low'
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#070d09';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      cover(from);
      if (to && to !== from) {
        ctx.globalAlpha = mix;
        cover(to);
        ctx.globalAlpha = 1;
      }
    };

    const shadeNow = () => {
      const k = Math.min(scrollY / (innerHeight * 0.9), 1);
      // depois dos projetos a imagem fica só sugerida: bem escura e desfocada
      const calm = Math.min(Math.max((scrollY - animationEnd()) / (innerHeight * 0.7), 0), 1);
      shade.style.opacity = String(k * darken() + calm * (0.9 - k * darken()));
      scrim.style.opacity = String(k * (1 - calm));
      canvas.classList.toggle('is-calm', calm > 0.02);
    };

    const tick = (now: number) => {
      request = 0;
      if (disposed) return;
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 1 / 60;
      previous = now;
      const target = goal();
      if (target !== current) direction = Math.sign(target - current);
      if (reduced.matches) current = target;
      else {
        // mola criticamente amortecida: começa e termina o movimento sem tranco
        const omega = 5;
        const x = omega * dt;
        const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
        const change = current - target;
        const temp = (velocity + omega * change) * dt;
        velocity = (velocity - omega * temp) * decay;
        current = target + (change + temp) * decay;
      }
      if (Math.abs(target - current) < 0.005 && Math.abs(velocity) < 0.02) {
        current = target;
        velocity = 0;
      }
      shadeNow();
      draw();
      if (current !== target) schedule();
      else previous = 0;
    };
    const schedule = () => {
      if (!disposed) request ||= requestAnimationFrame(tick);
    };
    const redraw = () => {
      drawnKey = '';
      schedule();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      redraw();
    });
    resize.observe(canvas);
    const stopListening = onFrameDecoded(redraw);
    addEventListener('scroll', schedule, { passive: true });
    current = goal();
    shadeNow();

    return () => {
      disposed = true;
      cancelAnimationFrame(request);
      resize.disconnect();
      stopListening();
      removeEventListener('scroll', schedule);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div ref={shadeRef} className="absolute inset-0 bg-ink opacity-0" />
      {/* coluna do texto: sombra à esquerda, só no desktop, que cresce depois da abertura */}
      <div
        ref={scrimRef}
        className="absolute inset-0 hidden opacity-0 md:block"
        style={{ background: 'linear-gradient(90deg, rgba(7,13,9,0.95) 0%, rgba(7,13,9,0.82) 32%, rgba(7,13,9,0.3) 58%, transparent 76%)' }}
      />
      {/* costura da borda esquerda, onde a imagem foi deslocada */}
      <div className="absolute inset-0 hidden md:block" style={{ background: 'linear-gradient(90deg, #070d09 0%, transparent 24%)' }} />
      {/* vinheta: escurece as bordas e deixa o centro (o rosto) respirar */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 85% 75% at 50% 42%, transparent 40%, rgba(4,10,3,0.72) 100%)' }}
      />
      {/* grão fixo de filme: une a ilustração ao resto da página; estático, sem custo de animação */}
      <div
        className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: '180px 180px' }}
      />
    </div>
  );
}
