import type { Project } from '../types';
import { projectsStatic } from '../data/projects';
import ProjectCard from './ProjectCard';
import FeaturedProject from './FeaturedProject';
import SectionHeading from './SectionHeading';
import BorderedColumn from './BorderedColumn';
import { useContent } from '../i18n/content';
import { label } from '../lib/typography';

export default function Projects() {
  const t = useContent();
  const projects: Project[] = projectsStatic.map((item, i) => ({ ...item, ...t.projects.items[i] }));
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projetos" className="relative z-10 px-[6vw] pt-6 pb-[100px]">
      <BorderedColumn maxWidth={1100} dark className="px-8 md:px-10 py-9">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} light />
        <div className="flex flex-col gap-14">
          {featured.map((project, i) => (
            <FeaturedProject key={project.title} project={project} flip={i % 2 === 1} />
          ))}
        </div>
        <h3 className={`mt-20 mb-8 text-[12px] text-sage ${label}`}>{t.projects.moreTitle}</h3>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={String(i + 1).padStart(2, '0')} />
          ))}
        </div>
      </BorderedColumn>
    </section>
  );
}
