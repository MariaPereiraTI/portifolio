import { useRef, useState } from 'react';
import type { Project } from '../types';
import RevealGroup from './RevealGroup';
import { focusRing } from '../lib/interaction';
import { headingCondensed } from '../lib/typography';
import { step } from '../lib/stagger';
import { useContent } from '../i18n/content';

/**
 * Índice dos demais projetos: nome, tipo e stack sempre visíveis; a prévia da imagem
 * segue o cursor só em dispositivos com mouse (nunca é a única forma de ver o projeto).
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const t = useContent();
  const area = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<Project | null>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !area.current) return;
    const box = area.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (preview.current) preview.current.style.transform = `translate3d(${x + 28}px, ${y - 110}px, 0)`;
    });
  };

  return (
    <RevealGroup>
      <div ref={area} className="relative md:max-w-[860px]" onPointerMove={move} onPointerLeave={() => setCurrent(null)}>
        <ul className="m-0 list-none p-0">
          {projects.map((p, i) => (
            <li key={p.title} className="reveal-item border-t border-paper/15 last:border-b" style={step(i % 4)}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setCurrent(p)}
                onFocus={() => setCurrent(null)}
                className={`group grid items-baseline gap-x-8 gap-y-1 py-6 text-paper no-underline md:grid-cols-[1fr_auto] md:py-7 ${focusRing}`}
              >
                <span
                  className={`${headingCondensed} text-[28px] leading-[1.1] transition-transform duration-300 ease-out-strong md:text-[36px] md:group-hover:translate-x-2`}
                >
                  {p.title}
                </span>
                <span className="order-3 text-[14.5px] leading-[1.5] text-bone/80 md:order-none md:col-start-1 md:row-start-2">
                  {p.tag}
                  <span className="hidden text-bone/65 md:inline"> — {p.stack.join(' / ')}</span>
                </span>
                <span className="text-[14px] font-semibold text-sage transition-colors group-hover:text-paper md:col-start-2 md:row-span-2 md:row-start-1 md:self-center md:text-right">
                  {p.isRepo ? t.projects.viewRepo : t.projects.viewLive} <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div
          ref={preview}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[300px] will-change-transform [@media(hover:hover)]:block"
        >
          <div
            className={`aspect-[4/3] overflow-hidden border border-paper/20 transition-[opacity,clip-path] duration-300 ease-out-strong ${
              current ? 'opacity-100 [clip-path:inset(0)]' : 'opacity-0 [clip-path:inset(0_0_100%_0)]'
            }`}
            style={{ background: current?.mockBg }}
          >
            {current?.image ? (
              <img src={current.image} alt="" className="h-full w-full object-cover object-top" />
            ) : (
              <div className="flex h-full items-center justify-center text-5xl">{current?.emoji}</div>
            )}
          </div>
        </div>
      </div>
    </RevealGroup>
  );
}
