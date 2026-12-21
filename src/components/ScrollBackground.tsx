import { useEffect, useRef } from 'react';
import { FRAME_COUNT, nearestDecoded, onFrameDecoded, want } from '../lib/frames';

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const DARKEN = 0.68; // escurecimento máximo, para o texto ler bem

/**
 * Um único fundo fixo para a página toda. A animação avança com a rolagem e os quadros
 * vizinhos são misturados, então o movimento é contínuo em vez de dar saltos de 24 fps.
 * A abertura fica sem escurecimento; ele aumenta conforme a página é percorrida.
 */
export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const shade = shadeRef.current!;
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

    const goal = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      return (range > 0 ? Math.min(Math.max(scrollY / range, 0), 1) : 0) * last;
    };

    const cover = (bitmap: ImageBitmap) => {
      const { width, height } = canvas;
      const sx = width / bitmap.width;
      const sy = height / bitmap.height;
      // cobre a tela, sem cortar o gesto inteiro em celulares estreitos
      const scale = Math.min(Math.max(sx, sy), Math.min(sx, sy) * 1.9);
      const w = bitmap.width * scale;
      const h = bitmap.height * scale;
      ctx.drawImage(bitmap, (width - w) / 2, (height - h) / 2, w, h);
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
      shade.style.opacity = String(Math.min(scrollY / (innerHeight * 0.9), 1) * DARKEN);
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
