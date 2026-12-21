import type { Project } from '../types';
import RevealGroup from './RevealGroup';
import { step } from '../lib/stagger';
import { focusRing } from '../lib/interaction';
import { label, headingCondensed } from '../lib/typography';
import { useContent } from '../i18n/content';

interface FeaturedProjectProps {
  project: Project;
  /** puts the media on the right on wide screens */
  flip?: boolean;
}

export default function FeaturedProject({ project, flip = false }: FeaturedProjectProps) {
  const t = useContent();
  const { tag, tagBg, title, desc, stack, url, mockBg, emoji, image, isRepo, featured } = project;

  return (
    <RevealGroup className="relative grid items-center gap-8 pt-9 md:grid-cols-2 md:gap-14">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
        <div className={`clip-item ${flip ? 'md:order-2' : ''}`}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group block no-underline"
          >
            <div className="relative overflow-hidden border border-paper/10 aspect-[4/3]" style={{ background: mockBg }}>
              {image ? (
                <img
                  src={image}
                  alt=""
                  className="block h-full w-full object-cover object-top transition-[transform,filter] duration-500 ease-out-strong saturate-[0.8] group-hover:scale-[1.03] group-hover:saturate-100"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-6xl">{emoji}</div>
              )}
            </div>
          </a>
        </div>

        <div className={flip ? 'md:order-1' : ''}>
          <div style={step(1)} className="reveal-item mb-4 flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center gap-2 border border-sage/40 px-3 py-1 text-[12px] text-sage ${label}`}>
              <span className="inline-block h-2 w-2" style={{ background: tagBg }} aria-hidden="true" />
              {tag}
            </span>
            {featured && (
              <span className={`bg-paper px-3 py-1 text-[12px] text-ink ${label}`}>
                {t.projects.roleLabel}: {t.projects.roles[featured]}
              </span>
            )}
          </div>
          <h3 style={step(2)} className={`${headingCondensed} reveal-item mb-3 text-[32px] leading-[1.05] text-paper md:text-[44px]`}>{title}</h3>
          <p style={step(3)} className="reveal-item mb-5 max-w-[460px] text-[15.5px] leading-[1.75] text-bone/75">{desc}</p>
          <div style={step(4)} className="reveal-item mb-6 flex flex-wrap gap-2">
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
    </RevealGroup>
  );
}
