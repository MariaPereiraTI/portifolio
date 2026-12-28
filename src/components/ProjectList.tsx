import type { Project } from '../types';
import { focusRing } from '../lib/interaction';
import { headingCondensed } from '../lib/typography';
import { useContent } from '../i18n/content';

/** Os demais projetos: só texto, uma linha por projeto. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const t = useContent();
  return (
    <ul className="m-0 list-none p-0 md:max-w-[860px]">
      {projects.map(({ title, tag, url, isRepo }) => (
        <li key={title} className="border-t border-paper/15 last:border-b">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 no-underline ${focusRing}`}
          >
            <span className={`${headingCondensed} text-[26px] leading-tight text-paper transition-colors group-hover:text-sage md:text-[30px]`}>
              {title}
            </span>
            <span className="text-[14px] text-sage">
              {tag} · {isRepo ? t.projects.viewRepo : t.projects.viewLive} <span aria-hidden="true">↗</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
