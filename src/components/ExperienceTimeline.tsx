import { useEffect, useRef, useState } from 'react';
import type { ExperienceEntry } from '../types';
import { headingCondensed, label } from '../lib/typography';

/**
 * Linha do tempo imersiva: à esquerda um painel que fica fixo e troca de período
 * conforme o cargo que está no centro da tela; à direita os cargos rolam normalmente
 * (o scroll nunca é sequestrado). Em telas pequenas vira uma lista simples.
 */
export default function ExperienceTimeline({ items }: { items: ExperienceEntry[] }) {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  // Qual cargo está no centro da tela.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [items.length]);

  // Linha que se preenche com o progresso dentro da seção (só transform).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      const fill = fillRef.current;
      if (!root || !fill) return;
      const r = root.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.4;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / Math.max(1, total)));
      fill.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative grid gap-0 md:grid-cols-[minmax(220px,0.8fr)_1.4fr] md:gap-16">
      {/* Painel fixo (só em telas largas) */}
      <div className="relative hidden md:block" aria-hidden="true">
        <div className="sticky top-[26vh] flex gap-8">
          <div className="relative w-px self-stretch bg-paper/15">
            <div ref={fillRef} className="absolute inset-0 origin-top bg-sage will-change-transform" style={{ transform: 'scaleY(0)' }} />
          </div>
          <div className="relative min-h-[220px] flex-1">
            {items.map((item, i) => (
              <div
                key={item.company}
                className="absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ease-out-strong motion-reduce:transition-none"
                style={{ opacity: i === active ? 1 : 0, transform: i === active ? 'none' : `translateY(${i < active ? -16 : 16}px)` }}
              >
                <div className={`${headingCondensed} text-[clamp(44px,5.2vw,84px)] leading-[0.95] text-paper`}>{item.period}</div>
                <div className={`mt-4 text-[15px] text-sage ${label}`}>{item.company}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cargos */}
      <div>
        {items.map((item, i) => (
          <article
            key={item.company}
            data-index={i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className={`border-t border-paper/15 py-12 transition-opacity duration-500 ease-out-strong md:min-h-[46vh] md:py-16 md:[&:not([data-on])]:opacity-35 ${i === active ? 'md:opacity-100' : ''}`}
            {...(i === active ? { 'data-on': '' } : {})}
          >
            <p className={`m-0 mb-3 text-[13px] font-medium text-sage md:hidden ${label}`}>{item.period}</p>
            <h3 className={`${headingCondensed} m-0 mb-2 text-[30px] leading-[1.05] text-paper md:text-[44px]`}>{item.role}</h3>
            <p className="m-0 mb-5 text-[14px] text-sage">{item.company}</p>
            <p className="m-0 max-w-[36em] text-[17px] leading-[1.75] text-bone/85">{item.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
