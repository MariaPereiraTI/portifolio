import type { ExperienceEntry } from '../types';
import Reveal from './Reveal';
import { label, headingCondensed } from '../lib/typography';

interface ExperienceItemProps {
  item: ExperienceEntry;
  index: string;
}

export default function ExperienceItem({ item, index }: ExperienceItemProps) {
  const { period, role, company, desc } = item;
  return (
    <Reveal>
      <div className="grid grid-cols-[92px_1fr] md:grid-cols-[160px_1fr] gap-6 md:gap-10 border-t border-paper/15 py-9">
        <div className="flex flex-col gap-2.5">
          <span className="w-2.5 h-2.5 bg-sage inline-block" aria-hidden="true" />
          <div className="font-black text-paper text-[15px] md:text-lg leading-tight">{period}</div>
          <span className="text-[11px] text-sage/60 font-bold" aria-hidden="true">{index}</span>
        </div>
        <div>
          <h3 className={`${headingCondensed} font-extrabold text-xl md:text-2xl mb-1.5 text-paper leading-tight`}>{role}</h3>
          <p className={`mb-3 text-bone/70 text-[13.5px] ${label}`}>{company}</p>
          <p className="text-bone/75 text-[15px] leading-[1.75] max-w-[620px]">{desc}</p>
        </div>
      </div>
    </Reveal>
  );
}
