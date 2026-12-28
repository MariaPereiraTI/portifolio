import type { ExperienceEntry } from '../types';
import { experienceStatic } from '../data/experience';
import ExperienceItem from './ExperienceItem';
import HighlightCard from './HighlightCard';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';

/** Trajetória: onde trabalhei e o que conquistei, numa só seção. */
export default function Experience() {
  const t = useContent();
  const experience: ExperienceEntry[] = experienceStatic.map((item, i) => ({ ...item, ...t.experience.items[i] }));

  return (
    <Section id="trajetoria">
      <SectionHeading title={t.experience.title} />
      <div>
        {experience.map((item) => (
          <ExperienceItem key={item.company} item={item} />
        ))}
      </div>
      <h3 className="mb-2 mt-20 text-[22px] font-semibold text-paper">{t.experience.achievementsTitle}</h3>
      <div>
        {t.about.highlights.map((highlight) => (
          <HighlightCard key={highlight.title} highlight={highlight} />
        ))}
      </div>
    </Section>
  );
}
