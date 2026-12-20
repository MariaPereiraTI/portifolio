import type { CSSProperties } from 'react';

/** A 16×16 scar with suture stitches marking a grid-line intersection. Fully positioned via `style`. */
export function PlusMark({ style }: { style: CSSProperties }) {
  return (
    <span aria-hidden="true" className="absolute w-4 h-4 pointer-events-none text-olive" style={style}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M2 13.5 L5.5 10 L8 10.5 L10.5 6 L14 2.5" />
        <path d="M3.6 8.8 L6.4 12.2" />
        <path d="M6.6 6.3 L9.4 9.7" />
        <path d="M9.6 3.8 L12.4 7.2" />
      </svg>
    </span>
  );
}

/** Column-edge marks sitting on a row's bottom border, present at every bordered horizontal line. */
export function EdgeMarks() {
  return (
    <>
      <PlusMark style={{ left: 0, bottom: '-8.5px', transform: 'translateX(-50%)' }} />
      <PlusMark style={{ left: '100%', bottom: '-8.5px', transform: 'translateX(-50%)' }} />
    </>
  );
}
