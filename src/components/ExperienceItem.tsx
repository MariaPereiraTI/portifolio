import type { ExperienceEntry } from '../types';
import Reveal from './Reveal';
import { label, headingCondensed } from '../lib/typography';

interface ExperienceItemProps {
  item: ExperienceEntry;
}

export default function ExperienceItem({ item }: ExperienceItemProps) {
  const { period, role, company, desc } = item;
  return (
    <Reveal>
      <div className="grid gap-5 border-t border-paper/15 py-10 md:grid-cols-[200px_1fr_1fr] md:gap-12">
        <div className={`pt-1.5 text-[12px] font-medium text-sage ${label}`}>{period}</div>
        <div>
          <h3 className={`${headingCondensed} m-0 mb-2 text-[28px] leading-[1.05] text-paper md:text-[36px]`}>
            {role}
          </h3>
          <p className={`m-0 text-[12px] text-bone/60 ${label}`}>{company}</p>
        </div>
        <p className="m-0 max-w-[520px] text-[15.5px] leading-[1.75] text-bone/75">{desc}</p>
      </div>
    </Reveal>
  );
}
