import type { Project } from '../types';
import { projectsStatic } from '../data/projects';
import ProjectChapter from './ProjectChapter';
import ProjectList from './ProjectList';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';

/** Quatro capítulos grandes (imagem alternando de lado) e o resto numa lista de texto. */
export default function Projects() {
  const t = useContent();
  const all: Project[] = projectsStatic.map((item, i) => ({ ...item, ...t.projects.items[i] }));
  const chapters = all.filter((p) => p.featured || p.chapter);
  const rest = all.filter((p) => !p.featured && !p.chapter);

  return (
    <Section id="projetos">
      <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="flex flex-col gap-14 md:gap-20">
        {chapters.map((project, i) => (
          <ProjectChapter key={project.title} project={project} flip={i % 2 === 1} />
        ))}
      </div>
      <h3 className="mb-6 mt-20 text-[22px] font-semibold text-paper">{t.projects.moreTitle}</h3>
      <ProjectList projects={rest} />
    </Section>
  );
}
