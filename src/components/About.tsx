import type { SkillGroup } from '../types';
import { skillGroupsStatic } from '../data/skills';
import SkillGroupRow from './SkillGroupRow';
import SectionHeading from './SectionHeading';
import Section from './Section';
import Reveal from './Reveal';
import { useContent } from '../i18n/content';
import { focusRing } from '../lib/interaction';

export default function About() {
  const t = useContent();
  const groups: SkillGroup[] = skillGroupsStatic.map((item, i) => ({ ...item, ...t.skills.groups[i] }));

  return (
    <Section id="sobre">
      <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />
      <Reveal>
        <p className="m-0 mb-16 max-w-[30em] text-[clamp(20px,2vw,26px)] leading-[1.5] text-paper">
          {t.hero.bioBefore}
          <a
            href="https://paradevs.io/software-house"
            className={`font-semibold text-paper underline decoration-sage underline-offset-4 ${focusRing}`}
          >
            ParaDevs
          </a>
          {t.hero.bioAfter}
        </p>
      </Reveal>
      <h3 className="m-0 mb-2 text-[22px] font-semibold text-paper">{t.skills.title}</h3>
      <div>
        {groups.map((group) => (
          <SkillGroupRow key={group.title} group={group} />
        ))}
      </div>
    </Section>
  );
}
