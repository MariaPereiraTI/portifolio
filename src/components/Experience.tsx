import type { ExperienceEntry } from '../types';
import { experienceStatic } from '../data/experience';
import ExperienceItem from './ExperienceItem';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';

export default function Experience() {
  const t = useContent();
  const experience: ExperienceEntry[] = experienceStatic.map((item, i) => ({ ...item, ...t.experience.items[i] }));

  return (
    <Section id="experiencia">
        <SectionHeading title={t.experience.title} />
        <div className="flex flex-col">
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} />
          ))}
          <div className="border-t border-paper/15" />
        </div>
    </Section>
  );
}
