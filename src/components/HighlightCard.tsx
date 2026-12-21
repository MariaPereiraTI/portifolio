import type { AboutHighlight } from '../types';
import RevealGroup from './RevealGroup';
import CountUp from './CountUp';
import { label, headingCondensed } from '../lib/typography';
import { step } from '../lib/stagger';

interface HighlightCardProps {
  highlight: AboutHighlight;
  featured?: boolean;
}

export default function HighlightCard({ highlight, featured }: HighlightCardProps) {
  const { tag, title, desc, stats, badge } = highlight;

  return (
    <RevealGroup className="relative grid gap-5 py-10 md:grid-cols-[240px_1fr] md:gap-16">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
      <div className={`reveal-item pt-1 text-[12px] text-sage ${label}`} style={step(1)}>
        {tag}
      </div>
      <div>
        <h3
          className={`${headingCondensed} reveal-item mb-4 leading-[1.05] text-paper ${
            featured ? 'text-[30px] md:text-[42px]' : 'text-[26px] md:text-[32px]'
          }`}
          style={step(2)}
        >
          {title}
        </h3>
        <p className="reveal-item mb-6 max-w-[640px] text-[15.5px] leading-[1.75] text-bone/75" style={step(3)}>
          {desc}
        </p>

        {stats && stats.length > 0 && (
          <div className="reveal-item mb-6 flex flex-wrap gap-x-12 gap-y-5" style={step(4)}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="mb-1.5 text-3xl font-black leading-none text-paper">
                  <CountUp value={stat.value} />
                </div>
                <div className={`max-w-[140px] text-[12px] text-bone/75 ${label}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {badge && (
          <div
            className="reveal-item inline-flex items-center gap-2.5 border border-paper/45 bg-paper/[0.07] px-4 py-2.5 text-[13px] font-medium text-paper"
            style={step(5)}
          >
            <span className="h-1.5 w-1.5 shrink-0 bg-sage" aria-hidden="true" />
            {badge}
          </div>
        )}
      </div>
    </RevealGroup>
  );
}
