import type { SkillGroup } from '../types';
import TechIcon from './TechIcon';
import RevealGroup from './RevealGroup';
import { label } from '../lib/typography';
import { step } from '../lib/stagger';

interface SkillGroupRowProps {
  group: SkillGroup;
}

/** Cada grupo é uma linha: nome pequeno à esquerda, ferramentas grandes à direita, entrando em sequência. */
export default function SkillGroupRow({ group }: SkillGroupRowProps) {
  const { title, items } = group;
  return (
    <RevealGroup className="relative grid items-baseline gap-4 py-6 md:grid-cols-[120px_1fr] md:gap-6">
      <div className="draw-line absolute inset-x-0 top-0 h-px bg-paper/15" />
      <h3 className={`reveal-item m-0 text-[13px] font-medium text-sage ${label}`} style={step(1)}>
        {title}
      </h3>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0">
        {items.map((item, i) => (
          <li
            key={item}
            style={step(i + 2)}
            className="heading-condensed reveal-item text-[clamp(20px,1.9vw,26px)] leading-[1.1] text-bone/80 hover:text-paper"
          >
            <span className="inline-flex items-center gap-3">
              <TechIcon name={item} className="h-[0.8em] w-[0.8em] shrink-0 text-sage" />
              {item}
            </span>
          </li>
        ))}
      </ul>
    </RevealGroup>
  );
}
