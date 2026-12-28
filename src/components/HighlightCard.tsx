import type { AboutHighlight } from '../types';
import RevealGroup from './RevealGroup';
import { label, headingCondensed } from '../lib/typography';
import { step } from '../lib/stagger';

/** Uma conquista em duas colunas: o número que a resume à esquerda, o que foi feito à direita. */
export default function HighlightCard({ highlight }: { highlight: AboutHighlight }) {
  const { tag, title, desc, stats } = highlight;
  const stat = stats?.[0];

  return (
    <RevealGroup className="relative grid gap-3 py-8 md:max-w-[860px] md:grid-cols-[190px_1fr] md:gap-12">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
      <div className="reveal-item" style={step(1)}>
        {stat && (
          <>
            <div className={`${headingCondensed} text-[44px] leading-none text-paper md:text-[56px]`}>{stat.value}</div>
            <div className={`mt-2 text-[13px] text-sage ${label}`}>{stat.label}</div>
          </>
        )}
      </div>
      <div className="reveal-item" style={step(2)}>
        <p className="m-0 mb-2 text-[14px] text-sage">{tag}</p>
        <h3 className={`${headingCondensed} m-0 mb-3 text-[26px] leading-[1.1] text-paper md:text-[32px]`}>{title}</h3>
        <p className="m-0 max-w-[36em] text-[16px] leading-[1.7] text-bone/80">{desc}</p>
      </div>
    </RevealGroup>
  );
}
