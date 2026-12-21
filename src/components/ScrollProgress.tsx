import { useEffect, useRef } from 'react';

/** Fio fino no topo que acompanha o quanto da página (e da animação) já foi percorrido. Só `transform`. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const range = document.documentElement.scrollHeight - innerHeight;
      const p = range > 0 ? Math.min(Math.max(scrollY / range, 0), 1) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => void (raf ||= requestAnimationFrame(update));
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px]">
      <div ref={ref} className="h-full origin-left scale-x-0 bg-sage/80" />
    </div>
  );
}
