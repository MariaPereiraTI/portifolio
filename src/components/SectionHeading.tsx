import RevealGroup from './RevealGroup';
import { PlusMark } from './GridMark';
import { step } from '../lib/stagger';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/** Título que sobe de dentro de uma máscara, frase de apoio e uma linha que se desenha, com a cicatriz na ponta. */
export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <RevealGroup className="mb-14 md:mb-20">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_minmax(0,340px)] md:gap-16">
        <h2 className="heading-condensed m-0 text-title text-paper">
          <span className="mask-line block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span>{title}</span>
          </span>
        </h2>
        {subtitle && (
          <p className="reveal-item m-0 max-w-[340px] text-[16px] leading-[1.7] text-bone/70" style={step(2)}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="relative mt-8 h-px w-full">
        <div
          className="draw-line absolute inset-0 bg-gradient-to-r from-paper/40 via-paper/15 to-transparent"
          style={step(1)}
        />
        <PlusMark style={{ left: 0, top: '50%', transform: 'translate(0, -50%)' }} />
      </div>
    </RevealGroup>
  );
}
