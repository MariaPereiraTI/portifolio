import { useEffect, useRef } from 'react';
import type { Project } from '../types';
import Reveal from './Reveal';
import { focusRing } from '../lib/interaction';
import { label, headingCondensed } from '../lib/typography';
import { useContent } from '../i18n/content';

interface FeaturedProjectProps {
  project: Project;
  /** puts the media on the right on wide screens */
  flip?: boolean;
}

/** Clip curto e mudo: só toca enquanto está na tela, e fica parado com movimento reduzido. */
function PhoneClip({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => void (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto w-[min(260px,62vw)] rounded-[28px] border border-paper/25 bg-black p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        className="block w-full aspect-[478/806] rounded-[20px] object-cover"
      />
    </div>
  );
}

export default function FeaturedProject({ project, flip = false }: FeaturedProjectProps) {
  const t = useContent();
  const { tag, tagBg, title, desc, stack, url, mockBg, emoji, image, isRepo, featured, video } = project;

  return (
    <Reveal>
      <div className="grid items-center gap-8 border-t border-paper/15 pt-9 md:grid-cols-2 md:gap-14">
        <div className={flip ? 'md:order-2' : ''}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group block no-underline"
          >
            {video ? (
              <div className="py-8 border border-paper/10" style={{ background: mockBg }}>
                <PhoneClip src={video.src} poster={video.poster} alt={title} />
              </div>
            ) : (
              <div className="relative overflow-hidden border border-paper/10 aspect-[4/3]" style={{ background: mockBg }}>
                {image ? (
                  <img
                    src={image}
                    alt=""
                    className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-6xl">{emoji}</div>
                )}
              </div>
            )}
          </a>
        </div>

        <div className={flip ? 'md:order-1' : ''}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center gap-2 border border-sage/40 px-3 py-1 text-[11px] text-sage ${label}`}>
              <span className="inline-block h-2 w-2" style={{ background: tagBg }} aria-hidden="true" />
              {tag}
            </span>
            {featured && (
              <span className={`bg-paper px-3 py-1 text-[11px] text-ink ${label}`}>
                {t.projects.roleLabel}: {t.projects.roles[featured]}
              </span>
            )}
          </div>
          <h3 className={`${headingCondensed} mb-3 text-[30px] font-black leading-tight text-paper md:text-[40px]`}>{title}</h3>
          <p className="mb-5 max-w-[460px] text-[15.5px] leading-[1.75] text-bone/75">{desc}</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span key={s} className="border border-paper/25 px-2.5 py-1 text-[11.5px] font-semibold text-bone">
                {s}
              </span>
            ))}
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-1.5 text-[14px] font-bold text-sage no-underline transition-[gap,color] hover:gap-2.5 hover:text-paper ${focusRing}`}
          >
            {isRepo ? t.projects.viewRepo : t.projects.viewLive} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </Reveal>
  );
}
