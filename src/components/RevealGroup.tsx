import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
}

/**
 * Um bloco que entra uma vez, em sequência: os filhos marcados com `reveal-item`,
 * `clip-item`, `draw-line` ou `mask-line` (ver index.css) seguem o atraso de `step(i)`.
 */
export default function RevealGroup({ children, className = '' }: RevealGroupProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`reveal-group ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
