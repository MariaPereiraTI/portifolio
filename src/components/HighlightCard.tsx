import type { AboutHighlight } from '../types';
import Reveal from './Reveal';
import { label, headingCondensed } from '../lib/typography';

interface HighlightCardProps {
  highlight: AboutHighlight;
  featured?: boolean;
}

export default function HighlightCard({ highlight, featured }: HighlightCardProps) {
  const { tag, title, desc, stats, badge } = highlight;

  return (
    <Reveal>
      <div className="grid gap-5 border-t border-paper/15 py-10 md:grid-cols-[240px_1fr] md:gap-16">
        <div className={`pt-1 text-[11px] text-sage ${label}`}>{tag}</div>
        <div>
          <h3
            className={`${headingCondensed} mb-4 leading-[1.05] text-paper ${
              featured ? 'text-[30px] md:text-[42px]' : 'text-[26px] md:text-[32px]'
            }`}
          >
            {title}
          </h3>
          <p className="mb-6 max-w-[640px] text-[15.5px] leading-[1.75] text-bone/75">{desc}</p>

          {stats && stats.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-x-12 gap-y-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="mb-1.5 text-3xl font-black leading-none text-paper">{stat.value}</div>
                  <div className={`max-w-[140px] text-[12px] text-bone/65 ${label}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {badge && (
            <div className="inline-flex items-center gap-2.5 border border-paper/25 px-4 py-2.5 text-[13px] text-bone">
              <span className="h-1.5 w-1.5 shrink-0 bg-sage" aria-hidden="true" />
              {badge}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
