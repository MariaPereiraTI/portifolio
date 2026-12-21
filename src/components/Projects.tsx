import type { Project } from '../types';
import { projectsStatic } from '../data/projects';
import ProjectCard from './ProjectCard';
import FeaturedProject from './FeaturedProject';
import RevealGroup from './RevealGroup';
import { step } from '../lib/stagger';
import SectionHeading from './SectionHeading';
import Section from './Section';
import { useContent } from '../i18n/content';
import { label } from '../lib/typography';

export default function Projects() {
  const t = useContent();
  const projects: Project[] = projectsStatic.map((item, i) => ({ ...item, ...t.projects.items[i] }));
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projetos">
        <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />
        <div className="flex flex-col gap-14">
          {featured.map((project, i) => (
            <FeaturedProject key={project.title} project={project} flip={i % 2 === 1} />
          ))}
        </div>
        <h3 className={`mt-20 mb-8 text-[12px] text-sage ${label}`}>{t.projects.moreTitle}</h3>
        <RevealGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <div key={project.title} className="reveal-item" style={step(i % 3)}>
              <ProjectCard project={project} />
            </div>
          ))}
        </RevealGroup>
    </Section>
  );
}
