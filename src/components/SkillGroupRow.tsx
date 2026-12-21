import type { SkillGroup } from '../types';
import Reveal from './Reveal';
import { label } from '../lib/typography';

interface SkillGroupRowProps {
  group: SkillGroup;
}

/** Cada grupo é uma linha: nome pequeno à esquerda, ferramentas em tamanho grande à direita. */
export default function SkillGroupRow({ group }: SkillGroupRowProps) {
  const { title, items } = group;
  return (
    <Reveal>
      <div className="grid items-baseline gap-4 border-t border-paper/15 py-9 md:grid-cols-[240px_1fr] md:gap-16">
        <h3 className={`m-0 text-[12px] font-medium text-sage ${label}`}>{title}</h3>
        <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-2 p-0">
          {items.map((item) => (
            <li
              key={item}
              className="heading-condensed text-[clamp(26px,3vw,40px)] leading-[1.1] text-bone/80 transition-colors duration-200 ease-out-strong hover:text-paper"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
