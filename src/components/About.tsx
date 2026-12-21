import HighlightCard from './HighlightCard';
import SectionHeading from './SectionHeading';
import BorderedColumn from './BorderedColumn';
import VideoBackground from './VideoBackground';
import Reveal from './Reveal';
import { useContent } from '../i18n/content';

export default function About() {
  const t = useContent();

  return (
    <section id="sobre" className="relative z-10 px-[6vw] pt-6 pb-[100px]">
      <VideoBackground />
      <BorderedColumn maxWidth={1000} dark className="px-8 md:px-10 py-9">
        <SectionHeading title={t.about.title} subtitle={t.about.subtitle} light />
        <Reveal>
          <p className="text-[17px] leading-[1.75] text-bone/80 max-w-[720px]">
            {t.about.introBefore}
            <strong className="text-paper">Python</strong>
            {t.about.introAfter}
          </p>
        </Reveal>
        {t.about.highlights.map((highlight, i) => (
          <HighlightCard
            key={i}
            highlight={highlight}
            index={`0${i + 1}`}
            featured={i === 0}
          />
        ))}
      </BorderedColumn>
    </section>
  );
}
