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
    <RevealGroup className="relative grid gap-5 py-10 md:grid-cols-[200px_1fr_1fr] md:gap-12">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
      <div className={`reveal-item pt-1.5 text-[12px] font-medium text-sage ${label}`} style={step(1)}>
        {period}
      </div>
      <div className="reveal-item" style={step(2)}>
        <h3 className={`${headingCondensed} m-0 mb-2 text-[28px] leading-[1.05] text-paper md:text-[36px]`}>{role}</h3>
        <p className={`m-0 text-[12px] text-bone/75 ${label}`}>{company}</p>
      </div>
      <p className="reveal-item m-0 max-w-[520px] text-[15.5px] leading-[1.75] text-bone/75" style={step(3)}>
        {desc}
      </p>
    </RevealGroup>
  );
}
