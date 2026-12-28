import { useEffect, useRef } from 'react';
import type { Project } from '../types';
import RevealGroup from './RevealGroup';
import { step } from '../lib/stagger';
import { focusRing } from '../lib/interaction';
import { headingCondensed } from '../lib/typography';
import { useContent } from '../i18n/content';

interface ProjectChapterProps {
  project: Project;
  /** inverte os lados (imagem à esquerda ou à direita) */
  flip?: boolean;
}

/** Um capítulo: imagem grande de um lado, o essencial do outro (o que é, meu papel, uma ação). */
export default function ProjectChapter({ project, flip }: ProjectChapterProps) {
  const t = useContent();
  const { tag, title, desc, url, mockBg, emoji, image, isRepo, featured } = project;
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  // Parallax sutil (até ~3% da altura), só transform, desligado com reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const f = frame.current;
      const i = img.current;
      if (!f || !i) return;
      const r = f.getBoundingClientRect();
      const k = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const shift = Math.max(-1, Math.min(1, k)) * r.height * 0.03;
      i.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.08)`;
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
    <RevealGroup className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`clip-item group block overflow-hidden no-underline md:col-span-6 ${flip ? 'md:order-2' : ''}`}
      >
        <div ref={frame} className="relative aspect-[3/2] overflow-hidden" style={{ background: mockBg }}>
          {image ? (
            <img
              ref={img}
              src={image}
              alt=""
              loading="lazy"
              className="block h-full w-full object-cover object-top saturate-[0.85] transition-[filter] duration-500 ease-out-strong group-hover:saturate-100"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl">{emoji}</div>
          )}
        </div>
      </a>

      <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
        <p style={step(1)} className="reveal-item m-0 mb-4 text-[15px] text-sage">
          {featured && <strong className="font-semibold text-paper">{t.projects.roles[featured]} · </strong>}
          {tag}
        </p>
        <h3 style={step(2)} className={`${headingCondensed} reveal-item m-0 mb-4 text-[30px] leading-[1.05] text-paper md:text-[40px]`}>
          {title}
        </h3>
        <p style={step(3)} className="reveal-item m-0 mb-6 max-w-[30em] text-[15.5px] leading-[1.65] text-bone/85 line-clamp-2">
          {desc}
        </p>
        <a
          style={step(4)}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`reveal-item group inline-flex items-center gap-1.5 text-[15px] font-bold text-sage no-underline transition-[gap,color] hover:gap-2.5 hover:text-paper ${focusRing}`}
        >
          {isRepo ? t.projects.viewRepo : t.projects.viewLive} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </RevealGroup>
  );
}
