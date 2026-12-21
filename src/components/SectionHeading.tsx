import Reveal from './Reveal';
import { PlusMark } from './GridMark';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/** Título grande à esquerda, frase de apoio à direita, uma linha fina com a cicatriz embaixo. */
export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_minmax(0,340px)] md:gap-16">
        <h2 className="heading-condensed m-0 text-title text-paper">{title}</h2>
        {subtitle && <p className="m-0 max-w-[340px] text-[16px] leading-[1.7] text-bone/70">{subtitle}</p>}
      </div>
      <div className="relative mt-8 h-px w-full bg-gradient-to-r from-paper/40 via-paper/15 to-transparent">
        <PlusMark style={{ left: 0, top: '50%', transform: 'translate(0, -50%)' }} />
      </div>
    </Reveal>
  );
}
