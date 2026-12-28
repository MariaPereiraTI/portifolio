import type { SkillGroup } from '../types';

export type SkillGroupStatic = Omit<SkillGroup, 'title'>;

/** Non-text fields only — title is translated, see i18n/content.ts.  */
export const skillGroupsStatic: SkillGroupStatic[] = [
  { icon: '🎨', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'React Native'] },
  { icon: '⚙️', items: ['Python', 'FastAPI', 'Go', 'PostgreSQL', 'Oracle', 'SQL/PL-SQL', 'Docker'] },
  { icon: '🛠️', items: ['Git', 'GitHub', 'Figma', 'Power BI', 'TOTVS Winthor', 'Procfit'] },
];
