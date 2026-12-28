import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/** Moldura única das seções: mesma largura, mesmos respiros, sem caixas. */
export default function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative z-10 px-[6vw] py-[clamp(72px,11vw,150px)] ${className}`}>
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}
