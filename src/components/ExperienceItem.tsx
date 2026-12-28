import type { ExperienceEntry } from '../types';
import RevealGroup from './RevealGroup';
import { label, headingCondensed } from '../lib/typography';
import { step } from '../lib/stagger';

interface ExperienceItemProps {
  item: ExperienceEntry;
}

export default function ExperienceItem({ item }: ExperienceItemProps) {
  const { period, role, company, desc } = item;
  return (
    <RevealGroup className="relative grid gap-4 py-10 md:max-w-[820px] md:grid-cols-[190px_1fr] md:gap-12">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
      <div className={`reveal-item pt-1.5 text-[13px] font-medium text-sage ${label}`} style={step(1)}>
        {period}
      </div>
      <div className="reveal-item" style={step(2)}>
        <h3 className={`${headingCondensed} m-0 mb-2 text-[28px] leading-[1.05] text-paper md:text-[38px]`}>{role}</h3>
        <p className="m-0 mb-4 text-[14px] text-sage">{company}</p>
        <p className="m-0 max-w-[36em] text-[16px] leading-[1.75] text-bone/80">{desc}</p>
      </div>
    </RevealGroup>
  );
}
