import type { CSSProperties } from 'react';

/** Posição do item numa entrada em sequência (usada pelo CSS como atraso). */
export const step = (i: number) => ({ '--i': i }) as CSSProperties;
