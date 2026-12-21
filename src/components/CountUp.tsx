import { useEffect, useRef, useState } from 'react';

/** "35º", "200 mil+": conta até o número uma vez, ao aparecer. Com movimento reduzido, mostra o valor final. */
export default function CountUp({ value }: { value: string }) {
  const match = /^(\D*)(\d+)(.*)$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(match ? 0 : 0);

  useEffect(() => {
    const node = ref.current;
    if (!node || !match || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = Number(match[2]);
    let raf = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1300, 1);
        setN(Math.round(target * (1 - Math.pow(1 - t, 4))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!match) return <>{value}</>;
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      <span aria-hidden="true">
        {match[1]}
        {reduced ? match[2] : n}
        {match[3]}
      </span>
    </span>
  );
}
