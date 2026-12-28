import type { SkillGroup } from '../types';

export type SkillGroupStatic = Omit<SkillGroup, 'title'>;

/** Non-text fields only — title is translated, see i18n/content.ts. Só o que uso com confiança. */
export const skillGroupsStatic: SkillGroupStatic[] = [
  { icon: '🎨', items: ['TypeScript', 'React', 'React Native', 'Tailwind'] },
  { icon: '⚙️', items: ['Python', 'FastAPI'] },
];
