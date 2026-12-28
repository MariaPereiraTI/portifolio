import type { Project } from '../types';
import { projectsStatic } from '../data/projects';
import ProjectIndex from './ProjectIndex';
import FeaturedProject from './FeaturedProject';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';

export default function Projects() {
  const t = useContent();
  const projects: Project[] = projectsStatic.map((item, i) => ({ ...item, ...t.projects.items[i] }));
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projetos">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />
        <div className="flex flex-col gap-14">
          {featured.map((project) => (
            <FeaturedProject key={project.title} project={project} />
          ))}
        </div>
        <h3 className="mb-6 mt-24 text-[22px] font-semibold text-paper">{t.projects.moreTitle}</h3>
        <ProjectIndex projects={rest} />
    </Section>
  );
}
