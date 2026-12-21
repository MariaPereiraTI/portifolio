import type { SkillGroup } from '../types';
import { skillGroupsStatic } from '../data/skills';
import SkillGroupRow from './SkillGroupRow';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';

export default function Skills() {
  const t = useContent();
  const skillGroups: SkillGroup[] = skillGroupsStatic.map((item, i) => ({ ...item, ...t.skills.groups[i] }));

  return (
    <Section id="skills">
        <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />
        <div className="flex flex-col">
          {skillGroups.map((group, i) => (
            <SkillGroupRow key={i} group={group} />
          ))}
          <div className="border-t border-paper/15" />
        </div>
    </Section>
  );
}
