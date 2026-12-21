import HighlightCard from './HighlightCard';
import SectionHeading from './SectionHeading';
import Section from './Section';
import Reveal from './Reveal';
import { useContent } from '../i18n/content';

export default function About() {
  const t = useContent();

  return (
    <Section id="sobre">
      <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />
      <Reveal>
        <p className="m-0 mb-16 max-w-[34em] text-lead text-bone/85">
          {t.about.introBefore}
          <strong className="text-paper">Python</strong>
          {t.about.introAfter}
        </p>
      </Reveal>
      {t.about.highlights.map((highlight, i) => (
        <HighlightCard key={i} highlight={highlight} featured={i === 0} />
      ))}
    </Section>
  );
}
