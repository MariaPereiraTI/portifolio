import type { Project } from '../types';
import RevealGroup from './RevealGroup';
import { step } from '../lib/stagger';
import { focusRing } from '../lib/interaction';
import { headingCondensed } from '../lib/typography';
import { useContent } from '../i18n/content';

interface FeaturedProjectProps {
  project: Project;
}

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  const t = useContent();
  const { tag, title, desc, stack, url, mockBg, emoji, image, isRepo, featured } = project;

  return (
    <RevealGroup className="relative grid items-center gap-8 pt-9 md:grid-cols-[1fr_1.3fr] md:gap-14">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
        <div className="clip-item md:order-2">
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

        <div className="md:order-1">
          <p style={step(1)} className="reveal-item m-0 mb-4 text-[15px] text-sage">
            {featured && <strong className="font-semibold text-paper">{t.projects.roles[featured]}</strong>}
            {featured && ' · '}
            {tag}
          </p>
          <h3 style={step(2)} className={`${headingCondensed} reveal-item mb-3 text-[32px] leading-[1.05] text-paper md:text-[44px]`}>{title}</h3>
          <p style={step(3)} className="reveal-item mb-5 max-w-[460px] text-[16.5px] leading-[1.7] text-bone/85">{desc}</p>
          <p style={step(4)} className="reveal-item m-0 mb-6 text-[14px] text-bone/75">
            {stack.join(' / ')}
          </p>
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
